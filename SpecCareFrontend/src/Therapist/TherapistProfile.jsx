import useFetch from "@/API Handle/useFetch";
import { useParams } from "react-router-dom";
import AppointmentSchedulerModal from "./AppointmentSchedulerModal";
import { useState } from "react";
import ReviewDisplay from "./ReviewDisplay";
import { Star } from "lucide-react";
import Loading from "@/component/Loading";

const TherapistProfile = () => {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`/auth/therapists/${id}`);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (loading) return <Loading></Loading>
  if (error) return <p className="text-center mt-4 text-red-500">{error}</p>;
  if (!data) return null;

  const {
    appUser,
    bio,
    expertise,
    currentHospital,
    place,
    onlineFee,
    offlineFee,
    degrees,
    registrationNumber,
    rating,
  } = data;
  const showLocation = (location) => {
    try {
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
    } catch (error) {
      console.log(error);
      return "";
    }
  };
  return (
    <div className=" w-1/2  mx-auto px-10 my-10  p-6 border border-gray-300 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <div className="w-40 h-40 rounded-full bg-gray-300 flex items-center justify-center mr-6">
          <img
            src={appUser.dp || "/doctor.jpg"}
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            {appUser.firstName} {appUser.lastName}
          </h2>
          <p> {degrees}</p>
          <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => {
              setIsModalOpen(!isModalOpen);
            }}
            className="mt-4  bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded"
          >
            Book Now
          </button>
        </div>

        <AppointmentSchedulerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        ></AppointmentSchedulerModal>
      </div>

      <div className="mb-4">
        <p>
          <strong>Email:</strong> {appUser.email}
        </p>
        <p>
          <strong>Contact:</strong> {appUser.contactNo}
        </p>
        <p>
          <strong>Registration Number:</strong> {registrationNumber}
        </p>
      </div>

      <div className="mb-4">
        <p>
          <strong>Bio:</strong> {bio || "Not provided"}
        </p>
        <p>
          <strong>Expertise:</strong> {expertise || "Not specified"}
        </p>
        <p></p>
      </div>

      <div className="mb-4">
        <p>
          <strong>Current Hospital:</strong>{" "}
          {currentHospital || "Not specified"}
        </p>
        <p>
          <strong>Place:</strong> {showLocation(place) || "Not specified"}
        </p>
      </div>

      <div className="mb-4">
        <p>
          <strong>Online Fee:</strong>{" "}
          {onlineFee ? `$${onlineFee}` : "Not specified"}
        </p>
        <p>
          <strong>Offline Fee:</strong>{" "}
          {offlineFee ? `$${offlineFee}` : "Not specified"}
        </p>
      </div>
      <ReviewDisplay therapistId={id}></ReviewDisplay>
      <AppointmentSchedulerModal
        isOpen={isModalOpen}
        onClose={setIsModalOpen}
        onlinefee={onlineFee}
        offlineFee={offlineFee}
        therapistId={id}
      ></AppointmentSchedulerModal>
    </div>
  );
};

export default TherapistProfile;
