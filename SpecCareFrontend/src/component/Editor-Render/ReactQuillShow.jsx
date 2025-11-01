import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import PropTypes from "prop-types";
const parseDescriptionToDelta = (description) => {
  try {
    const parsedDescription = JSON.parse(description);
    return parsedDescription.map((item) => {
      if (item.attributes) {
        return {
          insert: item.insert,
          attributes: item.attributes,
        };
      } else {
        return {
          insert: item.insert,
        };
      }
    });
  } catch (error) {
    console.log(error);
  }
  return [];
};

const ReactQuillShow = ({ description }) => {
  const delta = parseDescriptionToDelta(description);
  return (
    <p>
      <ReactQuill
        modules={{ toolbar: false }}
        value={{ ops: delta }}
        readOnly={true}
      />
    </p>
  );
};

export default ReactQuillShow;

ReactQuillShow.propTypes = {
  description: PropTypes.string.isRequired,
};
