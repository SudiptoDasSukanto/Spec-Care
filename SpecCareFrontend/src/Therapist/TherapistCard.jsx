import { Star } from "lucide-react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const TherapistCard = ({ data }) => {
  return (
    <div className="">
      <div className="flex flex-col justify-center items-center h-full text-center border-2 bg-blue-50 py-4 rounded-lg hover:scale-110 transition-transform duration-300">
        <img
          alt={name}
          className="w-48 h-48 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-800 bg-gray-800 bg-opacity-10"
          src={data.dp || "/doctor.jpg"}
        />
        {/* <p className=" leading-relaxed ">{data.bio}</p> */}
        
        <h2 className="text-black font-medium title-font tracking-wider text-lg">
          {data.name}
        </h2>
        <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < data.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        <span className="inline-block h-1 w-10   rounded bg-blue-500 mt-2 mb-2 mx-auto"></span>
        <p className="text-gray-900">{data.degrees}</p>
        {/* <p>{data.hospitalName}</p> */}
        <div className="flex-grow"></div>
        <div className=" justify-center flex">
          
          <Link to={`/professional/${data.id}`} className="mt-4 border border-blue-500 text-blue-600 hover:bg-blue-600 duration-300 transition-all hover:text-white font-bold py-2 px-4 rounded">
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TherapistCard;

TherapistCard.propTypes = {
  data: PropTypes.shape({
    id:PropTypes.string,
    name: PropTypes.string.isRequired,
    dp: PropTypes.string,
    bio: PropTypes.string,
    degrees: PropTypes.string.isRequired,
    hospitalName: PropTypes.string,
  }).isRequired,
};
