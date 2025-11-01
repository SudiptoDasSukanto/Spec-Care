import ReactQuill  from "react-quill";
import "react-quill/dist/quill.snow.css";



const parseDescriptionToDelta = (description) => {
  try {
    if (description && typeof description === 'string') {
      const parsedDescription = JSON.parse(description);
      
      if (parsedDescription instanceof Array) {
        return parsedDescription.map((item) => {
          return item.attributes
            ? { insert: item.insert, attributes: item.attributes }
            : { insert: item.insert };
        });
      }
    }
  } catch (error) {
    console.error("Failed to parse description:", error);
  }
  
  return [];
};

const QuillEditor = ({
  description,
  setEventDescription,
}) => {
  const delta = parseDescriptionToDelta(description);

  return (
    <p className="bg-white py-4 rounded-lg quill-border">
      <ReactQuill
         modules={{
          toolbar: [
            [{ header: "1" }, { header: "2" }, { font: [] }],
            [{ size: [] }],
            ["bold", "italic", "underline", "strike", "blockquote"],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ script: "sub" }, { script: "super" }],
            [{ indent: "-1" }, { indent: "+1" }, { direction: "rtl" }],
            [{ color: [] }, { background: [] }],
            [{ align: [] }],
            ["clean"],
            ["link"],
          ],
        }}
        formats={[
          "header",
          "font",
          "size",
          "bold",
          "italic",
          "underline",
          "strike",
          "blockquote",
          "list",
          "bullet",
          "indent",
          "script",
          "direction",
          "color",
          "background",
          "align",
          "link",
        ]}
        theme="snow"
        value={{ ops: delta }}
        onChange={(content, delta, source, editor) => {
          const str = JSON.stringify(editor.getContents().ops);
          // console.log("culprit: ", str);
          str.length > 0 && setEventDescription(str);
        }}
        readOnly={false}
      />
    </p>
  );
};

export default QuillEditor;
