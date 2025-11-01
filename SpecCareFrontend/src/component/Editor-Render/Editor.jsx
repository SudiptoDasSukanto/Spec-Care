import { useState, useEffect, useRef } from "react";
import PropTypes from 'prop-types';
// To install all required packages, run the following command:
// npm install @editorjs/editorjs @editorjs/header @editorjs/link @editorjs/raw @editorjs/image @editorjs/checklist @editorjs/list @editorjs/embed @editorjs/inline-code editorjs-latex katex
import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import LinkTool from '@editorjs/link';
import RawTool from '@editorjs/raw';
import ImageTool from '@editorjs/image';
import Checklist from '@editorjs/checklist';
import List from '@editorjs/list';
import Embed from '@editorjs/embed';
import InlineCode from '@editorjs/inline-code';
import EJLaTeX from 'editorjs-latex';
import katex from 'katex';
import 'katex/dist/katex.min.css';

import { uploadImage } from "../../API Handle/uploadImage";
import { toast } from "react-toastify";

const Editor = ({ initialData, setEditorContent,setIsChanged}) => {
    const [editor, setEditor] = useState(null);
    //toast("Hello",initialData.time, "JKKDSF")
    const editorInitialized = useRef(false);

    const initEditor = () => {
        if (editorInitialized.current) return;
        editorInitialized.current = true;

        const editorInstance = new EditorJS({
            holder: 'editorjs',
            placeholder: 'Start writing here...',
            autofocus: true,
            data: initialData || {}, // Set the initial content here
            tools: {
                header: {
                    class: Header,
                    inlineToolbar: true,
                    config: {
                        placeholder: 'Enter a header',
                        levels: [2, 3, 4],
                        defaultLevel: 3
                    }
                },
                linkTool: LinkTool,
                inlineCode: {
                    class: InlineCode,
                    shortcut: 'CMD+SHIFT+M',
                },
                image: {
                    class: ImageTool,
                    config: {
                        uploader: {
                            uploadByFile: async (file) => {
                                const fileUrl = await uploadImage(file);
                                if (fileUrl) {
                                    return {
                                        success: 1,
                                        file: {
                                            url: fileUrl
                                        }
                                    };
                                } else {
                                    return {
                                        success: 0
                                    };
                                }
                            }
                        },
                    }
                },
                embed: Embed,
                checklist: Checklist,
                list: List,
                raw: RawTool,
                Math: {
                    class: EJLaTeX,
                    inlineToolbar: true,
                    shortcut: 'CMD+SHIFT+M',
                    config: {
                        css: `.math-input {
                            padding: 5px; /* Add padding inside the box */
                            width: 100%!important;
                            height: 50px; /* Adjust height to make the input field larger */
                            border-radius: 8px; /* Optional: round the corners */
                            box-sizing: border-box; /* Ensure padding is included in the width/height */
                            font-size: 16px; /* Increase font size inside the input */
                        }`,                        
                        placeholder: 'Enter LaTeX code here',
                        render: (latexCode) => {
                            try {
                                return katex.renderToString(latexCode, {
                                    throwOnError: false
                                });
                            } catch (error) {
                                console.error('Failed to render LaTeX:', error);
                                return latexCode;
                            }
                        }
                    }
                },
            },
            onChange: async () => {
                if (setIsChanged) {
                    setIsChanged(true);
                }
                const savedData = await editorInstance.save();
                setEditorContent(savedData);
            },
        });

        setEditor(editorInstance);
    };

    useEffect(() => {
        initEditor();
        return () => {
            if (editor) {
                editor.destroy(); // Clean up the editor instance on component unmount
                setEditor(null);
                editorInitialized.current = false;
            }
        };
    }, []);

    return (
        <div className="flex flex-col space-y-4 border border-gray-300 rounded-md mt-4 p-4 bg-white shadow">
            {/** Editor */}
            <div id="editorjs"></div>
        </div>
    );
};

export default Editor;

Editor.propTypes = {
  initialData: PropTypes.object,
  setEditorContent: PropTypes.func.isRequired,
  setIsChanged: PropTypes.func
};

Editor.defaultProps = {
  initialData: {},
  setIsChanged: () => {}
};
