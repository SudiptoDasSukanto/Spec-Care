import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../../API Handle/useFetch";
import ReactQuillShow from "../../component/Editor-Render/ReactQuillShow";
import { Button } from "antd";
import RegisteredUsersTable from "./RegisteredUserOfAEvent";

const EventDetails = () => {
  const { id } = useParams();
  const { data, loading } = useFetch(`/auth/findEvent/${id}`);
  const navigate = useNavigate();
  if (loading) return <div>Loading...</div>;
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
    <div>
      <div className="w-full flex items-center justify-between mb-6">
        <h1 className="text-3xl  font-bold ">Event Details</h1>
        <button className="border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white rounded-md px-2 py-1 duration-300 flex justify-center " onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
      <div className="w-full h-60">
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
            <p>{new Date(data.startTime).toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })}</p>
          </div>
        </div>
        <div className="flex items-center">
          <i className="fas fa-clock text-2xl text-green-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event End Time</p>
            <p>{new Date(data.endTime).toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })}</p>
          </div>
        </div>
        <div className="flex items-center">
          <i className="fas fa-map-marker-alt text-2xl text-red-500 mr-3"></i>
          <div>
            <p className="font-semibold">Event Location</p>
            {/* <p>{showLocation(data.location)}</p> */}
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
      <RegisteredUsersTable eventId={id}></RegisteredUsersTable>
    </div>
  );
};

export default EventDetails;
