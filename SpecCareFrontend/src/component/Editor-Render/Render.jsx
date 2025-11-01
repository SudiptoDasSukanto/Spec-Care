import katex from 'katex';
import 'katex/dist/katex.min.css';
import PropTypes from "prop-types";

const Render = ({ data }) => {
    //console.log(data)
    const renderBlock = (block) => {
        switch (block.type) {
            case "header": {
                const HeadingTag = `h${block.data.level}`;
                return (
                    <HeadingTag key={block.id} className={`text-${block.data.level * 2}xl font-bold mb-4`}>
                        {block.data.text}
                    </HeadingTag>
                );
            }
            case "paragraph":
                return (
                    <p key={block.id} className="mb-4">
                        <span dangerouslySetInnerHTML={{ __html: block.data.text }} />
                    </p>
                );
            case "list":
                return block.data.style === "unordered" ? (
                    <ul key={block.id} className="list-disc list-inside mb-4">
                        {block.data.items.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                ) : (
                    <ol key={block.id} className="list-decimal list-inside mb-4">
                        {block.data.items.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ol>
                );
            case "image":
                return (
                    <div key={block.id} className="mb-4 flex flex-col items-center justify-center">
                        <img src={block.data.file.url} alt={block.data.caption || ''} className="max-w-96 h-auto" />
                        {block.data.caption && (
                            <p className="text-sm text-gray-600 text-center mt-2">{block.data.caption}</p>
                        )}
                    </div>
                );
            case "checklist":
                return (
                    <div key={block.id} className="mb-4">
                        {block.data.items.map((item, index) => (
                            <div key={index} className="flex items-center mb-1">
                                <input
                                    type="checkbox"
                                    checked={item.checked}
                                    readOnly
                                    className="mr-2"
                                />
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>
                );

            case "raw":
                return (
                    <div key={block.id} className="mb-4">
                        <div dangerouslySetInnerHTML={{ __html: block.data.html }} />
                    </div>
                );
            case "Math":
                return (
                    <div key={block.id} className="mb-4">
                        <div
                            dangerouslySetInnerHTML={{
                                __html: katex.renderToString(block.data.math, {
                                    throwOnError: false,
                                }),
                            }}
                        />
                    </div>
                );

            case "linkTool":
                return (
                    <div key={block.id} className="mb-4">
                        <a
                            href={block.data.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 underline"
                        >
                            {block.data.link}
                        </a>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="">
            {data?.blocks?.map((block) => renderBlock(block))}
        </div>
    );
};

export default Render;


Render.propTypes = {
  data: PropTypes.shape({
    blocks: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        data: PropTypes.object.isRequired,
      })
    ),
  }),
};

Render.defaultProps = {
  data: {
    blocks: [],
  },
};

