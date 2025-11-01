import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../API Handle/useFetch";
import ReactQuillShow from "../component/Editor-Render/ReactQuillShow";
import RegisterEvent from "./RegisterEvent";
import { useEffect, useState } from "react";

const UserEventDetails = () => {
  const { id } = useParams();
  const { data, loading } = useFetch(`/auth/findEvent/${id}`);
  const [open, setOpen] = useState(false);
  const [isResitered, setIsResistered] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const eventItems = JSON.parse(localStorage.getItem("eventResiterd")) ;
    setIsResistered(eventItems ? eventItems?.includes(parseInt(id)) : null);
    // console.log(eventItems, eventItems.includes(parseInt(id)), id);
  }, [id]);
  if (loading)
    return (
      <div className="animate-pulse mx-20 my-5 ">
        <div className="w-full h-96 bg-gray-300 mb-4 rounded-md"></div>
        <div className="h-8 bg-gray-300 w-3/4 mb-4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-16 bg-gray-300 rounded"></div>
          <div className="h-16 bg-gray-300 rounded"></div>
          <div className="h-16 w-40 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  console.log(data);
  const showLocation = (location) => {
    const locationInfo = JSON.parse(location);
    const locationArray = [
      locationInfo.house,
      locationInfo.street,
      locationInfo.area,
      locationInfo.city,
      locationInfo.state,
      locationInfo.zip,
      locationInfo.country,
    ];
    return locationArray.filter((item) => item !== null).join(", ");
  };
  return (
    <div className="max-w-4xl mx-auto my-10 p-6 bg-white rounded-lg shadow-md ">
      <div className="w-full flex items-center justify-between mb-6">
        <h1 className="text-3xl  font-bold ">Event Details</h1>
        <button
          className="px-4 py-1 bg-rose-500 text-white rounded-md hover:bg-rose-400 transition duration-300"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </div>
      <div className="w-full h-96 object-cover">
        <img
          className="w-full h-full"
          src={data.coverPictureUrl}
          alt={data.title}
        />
      </div>
      <p className="text-xl font-bold my-4"> {data.title}</p>
      <ReactQuillShow description={JSON.parse(data?.description) || []} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="flex items-center">
          <i className="fas fa-calendar-alt text-2xl text-blue-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event Start Date</p>
            <p>
              {new Date(data.startTime).toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <i className="fas fa-clock text-2xl text-green-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event End Time</p>
            <p>
              {new Date(data.endTime).toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <i className="fas fa-map-marker-alt text-2xl text-red-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event Location</p>
            {/* <p></p>{showLocation(data.location)} */}
            <p>Therap Bd, Dhaka</p>
          </div>
        </div>
        <div className="flex items-center">
          <i className="fas fa-dollar-sign text-2xl text-yellow-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event Fee</p>
            <p>{data.fee}</p>
          </div>
        </div>
        <div className="flex items-center">
          <i className="fas fa-tag text-2xl text-purple-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event Type</p>
            <p>{data.eventType}</p>
          </div>
        </div>
      </div>
      {!isResitered ?(
        <button
          className="px-4 mt-5 py-1 bg-rose-500 text-white rounded-md hover:bg-rose-400 transition duration-300"
          onClick={() => setOpen(true)}
        >
          Resiter Event
        </button>
      ) : <p className="text-xl text-rose-500 mt-4">You already Registerd for this event!</p>}
      <RegisterEvent
        eventId={data.id}
        fee={data.fee}
        open={open}
        setOpen={setOpen}
      ></RegisterEvent>
    </div>
  );
};

export default UserEventDetails;
