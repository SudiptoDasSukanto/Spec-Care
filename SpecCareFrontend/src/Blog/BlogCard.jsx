import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const BlogCard = ({ blogData }) => {
  const { title, coverPictureUrl, id, appuser_name, appuser_photo,types} = blogData;
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex h-52 hover:scale-110 transition-all duration-300 ">
      <div className="w-3/5">
        <img
          src={coverPictureUrl}
          alt={title}
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div className="px-4 flex flex-col">
        <h3 className="text-xl font-semibold my-2 text-start ">{title}</h3>
        <p className="text-start">{types}</p>
        <div className="flex items-center mb-4">
          <img
            src={appuser_photo}
            alt={appuser_name}
            className="w-10 h-10 rounded-full mr-3"
          />
          
          <span className="text-gray-600">{appuser_name}</span>
        </div>
        <div className="flex-grow"></div>
        <button
          onClick={() => navigate(`/blog/${id}`)}
          className="inline-block w-40 bg-rose-500 text-white py-2 px-4 mb-4 rounded hover:bg-rose-400 transition duration-300"
        >
          Read More
        </button>
      </div>
    </div>
  );
};

export default BlogCard;

BlogCard.propTypes = {
  blogData: PropTypes.shape({
    title: PropTypes.string.isRequired,
    coverPictureUrl: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    appuser_name: PropTypes.string.isRequired,
    appuser_photo: PropTypes.string.isRequired,
    types:PropTypes.string,
  }).isRequired,
};
