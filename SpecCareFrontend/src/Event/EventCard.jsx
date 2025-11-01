import { Link } from "react-router-dom";
import { IoMdTime } from "react-icons/io";
import PropTypes from "prop-types";
const EventCard = ({ eventsData }) => {
  const {
    id,
    title,
    startTime,
    fee,
    eventType,
    coverPictureUrl = "https://placehold.co/600x400",
  } = eventsData;

  return (
    <div>
      <div
        data-aos="zoom-in-up"
        className="w-full bg-base-100 shadow-xl rounded-lg"
      >
        <figure>
          <img
            className="object-cover object-center w-full h-60"
            src={coverPictureUrl}
            alt="Shoes"
          />
        </figure>
        <div className="px-4 py-2 h-40">
          <div>
            <h2 className="font-bold text-lg mb-2">{title}</h2>
            <p className="flex items-center mb-1">
              <IoMdTime className="mr-2 text-green-500 text-xl"/>
              {new Date(startTime).toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </p>
            <div className="flex justify-between">
              <p className="flex items-center mb-1">
                {eventType === "online" ? (
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                ) : (
                  <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
                )}
                {eventType}
              </p>
              <p>{fee == 0 ? "Free" : `$${fee}`}</p>
            </div>
          </div>
          <div className="flex justify-end">
            <Link
              to={`/event/${id}`}
              className="text-white w-full mt-2 bg-gradient-to-br from-pink-500 to-orange-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-pink-200 dark:focus:ring-pink-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
EventCard.propTypes = {
  eventsData: PropTypes.object,
};
