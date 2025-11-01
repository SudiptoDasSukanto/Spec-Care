import { useState } from 'react';
import PropTypes from 'prop-types';
import { updateProfile } from './updateProfile';

const EditButton = ({ onClick }) => {
    return (
        <button className='px-3 flex items-center rounded-lg bg-teal-700 text-white text-sm' onClick={onClick}>Edit</button>
    );
};

EditButton.propTypes = {
    onClick: PropTypes.func.isRequired,
};

const UserProfileDetails = ({ userData, setUserData }) => {
    const [editMode, setEditMode] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserData({ ...userData, [name]: value });
    };

    const handleSaveClick = async () => {
        console.log(userData);
        const res = await updateProfile({
            appUser: {
                ...userData
            }
        });
        console.log(res);
        setEditMode(false);
    };

    return (
        <div className="bg-gray-100 lg:p-4 px-2 py-4 rounded-lg lg:col-span-3">
            <div className="grid grid-cols-1 gap-4 px-4 lg:px-8 py-2">
                <div className='flex justify-between'>
                    <div className="contact-item text-lg font-bold">User Details</div>
                    {editMode ? (
                        <div className='flex'>
                            <button className='px-3 flex items-center rounded-lg bg-red-700 text-white text-sm' onClick={() => setEditMode(false)}>Cancel</button>
                            <button className='ml-2 px-3 flex items-center rounded-lg bg-teal-700 text-white text-sm' onClick={handleSaveClick}>Save</button>
                        </div>
                    ) : (
                        <EditButton onClick={() => setEditMode(!editMode)} />
                    )}
                </div>

                {editMode ? (
                    <>
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Weight (kg)</div>
                            <input
                                type="number"
                                name="weight"
                                value={userData?.weight}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Height (cm)</div>
                            <input
                                type="number"
                                name="height"
                                value={userData?.height}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Date of Birth</div>
                            <input
                                type="date"
                                name="birthOfdate"
                                value={userData?.birthOfdate}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            />
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Blood Type</div>
                            <select
                                name="bloodType"
                                value={userData?.bloodType}
                                onChange={handleInputChange}
                                className="text-gray-600 border rounded-lg px-3 py-1 w-80"
                            >
                                <option value="">Select Blood Type</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                            </select>
                        </div>
                    
                    </>
                ) : (
                    <>
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Weight</div>
                            <div className='text-gray-600'>{userData?.weight} kg</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Height</div>
                            <div className='text-gray-600'>{userData?.height} cm</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Date of Birth</div>
                            <div className='text-gray-600'>{userData?.birthOfdate}</div>
                        </div>
                        <hr />
                        <div className="contact-item flex justify-between">
                            <div className='text-black'>Blood Type</div>
                            <div className='text-gray-600'>{userData?.bloodType}</div>
                        </div>
                        
                    </>
                )}
            </div>
        </div>
    );
};

export default UserProfileDetails;

UserProfileDetails.propTypes = {
    userData: PropTypes.shape({
        weight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        birthOfdate: PropTypes.string,
        bloodType: PropTypes.string,
        bio: PropTypes.string,
    }).isRequired,
    setUserData: PropTypes.func.isRequired,
};