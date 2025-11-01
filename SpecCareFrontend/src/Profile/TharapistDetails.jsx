import { useState } from 'react';
import MapModal from '../component/MapModal';
import PropTypes from 'prop-types';
import { updateProfile } from './updateProfile';
import TherapistAvailability from './TherapistAvailability';

const EditButton = ({ onClick }) => {
    return (
        <button className='px-3 flex items-center rounded-lg bg-teal-700 text-white text-sm' onClick={onClick}>Edit</button>
    );
};

EditButton.propTypes = {
    onClick: PropTypes.func.isRequired,
};


const TharapistDetails = ({ therapistData, setTherapistData }) => {
    const [mapModalOpen, setMapModalOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editMode ,setEditMode] = useState(false)
    const [locationInfo, setLocationInfo] = useState(() => {
        try {
            return therapistData.place ? JSON.parse(therapistData.place) : null;
        } catch (error) {
            console.error('Error parsing therapistData.place:', error);
            return null;
        }
    });
    const [location, setLocation] = useState("");
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setTherapistData({ ...therapistData, [name]: value });
    };
    const showLocation = (location) => {
        try{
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
        }
        catch(error){
            console.log(error)
            return ""
        }
        
      };


    const handleSaveClick = async() => {
        console.log(therapistData)
        const res = await updateProfile({
                therapist: {
                currentHospital: therapistData.currentHospital,
                place: locationInfo? JSON.stringify(locationInfo) : location,
                onlineFee: therapistData.onlineFee,
                offlineFee: therapistData.offlineFee,
                bio: therapistData.bio
                }
        })
        console.log(res)
        setEditMode(false);
    };


    return (
        <div className="bg-gray-100 lg:p-4 px-2 py-4 rounded-lg lg:col-span-3">
            <div className="grid grid-cols-1 gap-4 px-4 lg:px-8 py-2">
                <div className='flex justify-between'>
                    <div className="contact-item text-lg font-bold">Therapist Details</div>
                    {editMode ? (
                        <div className='flex'>
                            <button className='px-3 flex items-center rounded-lg bg-red-700 text-white text-sm' onClick={()=>setEditMode(false)}>Cancel</button>
                            <button className='ml-2 px-3 flex items-center rounded-lg bg-teal-700 text-white text-sm' onClick={handleSaveClick}>Save</button>
                        </div>
                    ) : (
                        <EditButton onClick={() => setEditMode(!editMode)} />
                    )}
                </div>

                {editMode ? (
                    <>
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Hospital Name</div>
                            <input
                                type="text"
                                name="currentHospital"
                                value={therapistData.currentHospital}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Location</div>
                            <div className="flex" onClick={()=>setMapModalOpen(true)}>
                                <input
                                    type="text"
                                    name="location"
                                    value={location || showLocation(therapistData.place)}
                                    className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                                />
                            </div>
                            <MapModal isOpen={mapModalOpen} locationInfo={locationInfo} setLocation={setLocation} setLocationInfo={setLocationInfo} onClose={() => setMapModalOpen(false)} />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Online Fee</div>
                            <input
                                type="text"
                                name="onlineFee"
                                value={therapistData.onlineFee}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Offline Fee</div>
                            <input
                                type="text"
                                name="offlineFee"
                                value={therapistData.offlineFee}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Bio</div>
                            <textarea
                                name="bio"
                                value={therapistData.bio}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Registrations Number</div>
                            <div className='text-gray-600'>{therapistData.registrationNumber}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Degree</div>
                            <div className='text-gray-600'>{therapistData.degrees}</div>
                        </div>
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Availabilie Time</div>
                            <div className="flex justify-center">
                                <button className="lg:px-4 px-2 py-1 text-sm bg-teal-700 text-white rounded-lg" onClick={() => setIsModalOpen(true)}>
                                    Update Time
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Hospital Name</div>
                            <div className='text-gray-600'>{therapistData.currentHospital}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Location</div>
                            <div className='text-gray-600'>{showLocation(therapistData.place)}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Online Fee</div>
                            <div className='text-gray-600'>{therapistData.onlineFee}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Offline Fee</div>
                            <div className='text-gray-600'>{therapistData.offlineFee}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Bio</div>
                            <div className='text-gray-600'>{therapistData.bio}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Registrations Number</div>
                            <div className='text-gray-600'>{therapistData.registrationNumber}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Degree</div>
                            <div className='text-gray-600'>{therapistData.degrees}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Availabilie Time</div>
                            <div className="flex justify-center">
                                <button className="lg:px-4 px-2 py-1 text-sm bg-teal-700 text-white rounded-lg" onClick={() => setIsModalOpen(true)}>
                                    Update Time
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
            <TherapistAvailability isOpen={isModalOpen} onClose={setIsModalOpen} ></TherapistAvailability>
        </div>
    );
};

export default TharapistDetails;


TharapistDetails.propTypes = {
    therapistData: PropTypes.shape({
      isDoctor: PropTypes.bool,
      currentHospital: PropTypes.string,
      place: PropTypes.string,
      onlineFee: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      offlineFee: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      bio: PropTypes.string,
      registrationNumber: PropTypes.string,
      degrees: PropTypes.string,
      specialization: PropTypes.string,
      experience: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    }).isRequired,
    setTherapistData: PropTypes.func.isRequired,
};