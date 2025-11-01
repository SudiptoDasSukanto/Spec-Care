import { useState } from "react";
import PropTypes from "prop-types";
import Spinner from "../component/Spinner";
import { uploadImage } from "../API Handle/uploadImage";
import { IoCamera } from "react-icons/io5";
import { updateProfile } from "./updateProfile";

const ProfileSections = ({ profileDetails }) => {
  const [imageUploading, setImageUploading] = useState(false);
  const [imageLink, setImage] = useState(profileDetails?.dp);

  const handleuploadImage = async (file) => {
    setImageUploading(true);
    const res = await uploadImage(file);
    console.log(res);
    if (res) {
      setImage(res);
      const saveToProfile = await updateProfile({ appUser: { dp: res } });
      console.log(saveToProfile);
    }
    setImageUploading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center text-center bg-gray-100 pt-2 rounded-lg">
      <div className="rounded-full">
        {imageLink ? (
          <img
            src={imageLink}
            alt="Profile"
            className="rounded-full h-24 md:h-60 md:w-60 w-24 "
          />
        ) : (
          <div className="rounded-full  h-24 md:h-32 md:w-32 w-24 flex items-center justify-center bg-[#7BA1A4] text-white text-3xl font-bold">
            {profileDetails?.firstName[0]}
          </div>
        )}
      </div>
      <div className="my-2">
        <label
          htmlFor="file"
          className="bg-teal-700 text-white rounded-xl py-2 px-2 xl:px-3 text-xs flex  items-center"
        >
          {imageUploading ? (
            <div className="w-20 h-4">
              <Spinner />
            </div>
          ) : (
            <>
              <IoCamera className="mr-2"/>
              Change
            </>
          )}
          <input
            type="file"
            id="file"
            accept="image/*"
            style={{ opacity: 0, width: 0, height: 0 }}
            onChange={async (e) => {
              const file = e.target.files && e.target.files[0];
              if (file) {
                handleuploadImage(file);
              }
            }}
          />
        </label>
      </div>
      <div className="text-2xl font-bold">
        {profileDetails?.firstName + " " + profileDetails?.lastName}
      </div>
      <div className="text-sm text-gray-500">
        {profileDetails?.role}
      </div>
    </div>
  );
};

ProfileSections.propTypes = {
  profileDetails: PropTypes.shape({
    profileImage: PropTypes.string,
    firstName: PropTypes.string.isRequired,
    lastName: PropTypes.string.isRequired,
    role: PropTypes.string,
    dp: PropTypes.string,
  }).isRequired,
};

export default ProfileSections;
