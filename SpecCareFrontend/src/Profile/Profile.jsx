import { useEffect, useState } from 'react';
import ChangePasswordModal from './ChangePasswordModal';
import useFetch from '../API Handle/useFetch';
import ProfileSections from './ProfileSections';
import TharapistDetails from './TharapistDetails';
import { updateProfile } from './updateProfile';
import UserProfileDetails from './UserProfileDetails';
import PropTypes from 'prop-types';
import Loading from '@/component/Loading';
const EditButton = ({ onClick }) => {
    return (
        <button className='px-3 flex items-center rounded-lg bg-teal-700 text-white text-sm' onClick={onClick}>Edit</button>
    );
};
EditButton.propTypes = {
    onClick: PropTypes.func.isRequired,
};

const ProfileCard = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const { data:profileInfo, loading, setData } = useFetch(`/auth/findUser/${user.id}`);
    
    const [basicFormData, setBasicFormData] = useState({
        firstName: "",
        lastName: "",
        contactNo: "",
    });
    const [therapistData, setTherapistData] = useState({
        place: "",
        currentHospital: "",
        onlineFee: "",
        offlineFee: "",
        bio: "",
        degrees:"",
        registrationNumber:""
        
    });
    const [userFormData,setUserFormData]= useState({
        birthOfdate : "",
        height :  "" ,
        weight : "",
        bloodType : ""
    });

    const [editMode, setEditMode] = useState(false);

    const [isModalOpen, setIsModalOpen] = useState(false);


    

    const handleSaveClick = async (section) => {
        if (section) {
            const res = await updateProfile({
                appUser: {
                    firstName: basicFormData.firstName,
                    lastName: basicFormData.lastName,
                    contactNo: basicFormData.contactNo
                }
            });
            console.log(res);
            if(res){
                setData((prev) => ({ 
                    ...prev,
                    firstName: basicFormData.firstName,
                    lastName: basicFormData.lastName,
                    contactNo: basicFormData.contactNo 
                }));
            }
        }
        setEditMode(false);
    };
    useEffect(()=>{
        setBasicFormData({
            firstName: profileInfo?.firstName || "",
            lastName: profileInfo?.lastName || "",
            contactNo: profileInfo?.contactNo || "",
        });
        setUserFormData({
            birthOfdate : profileInfo?.birthOfdate || "",
            height :   profileInfo?.height || "" ,
            weight : profileInfo?.weight || "",
            bloodType : profileInfo?.bloodType || ""
        })
        if(profileInfo?.therapist){
            setTherapistData({
                place: profileInfo.therapist?.place || "",
                currentHospital: profileInfo.therapist?.currentHospital || "",
                onlineFee: profileInfo.therapist?.onlineFee || "",
                offlineFee: profileInfo.therapist?.offlineFee || "",
                bio: profileInfo.therapist?.bio || "",
                degrees: profileInfo.therapist?.degrees || "",
                registrationNumber: profileInfo.therapist?.registrationNumber || ""
            });
        }
    },[profileInfo])

    if (loading) {
        return (
            <Loading></Loading>
        );
    }



    return (
        <div className="grid gap-4 p-4 lg:grid-cols-3 mx-5 md:mx-40 my-10">
            <ProfileSections profileDetails={{ firstName: profileInfo.firstName, lastName: profileInfo.lastName, role: profileInfo.role ,dp:profileInfo.dp }} ></ProfileSections>
            <div className="bg-gray-100 lg:p-4 px-2 py-4 rounded-lg lg:col-span-2">
                <div className="grid grid-cols-1 gap-4 px-4 lg:px-8 py-2">
                    <div className='flex justify-between'>
                        <div className="contact-item text-lg font-bold">About</div>
                        {editMode ? (
                            <>
                                <div className='flex'>
                                    <button className='px-3 flex items-center rounded-lg bg-red-700 text-white text-sm' onClick={() => setEditMode(false)}>Cancel</button>
                                    <button className='ml-2 px-3 flex items-center rounded-lg bg-teal-700 text-white text-sm' onClick={() => handleSaveClick('about')}>Save</button>
                                </div>
                            </>
                        ) : (
                            <EditButton onClick={() => setEditMode(!editMode)} />
                        )}
                    </div>
                    {editMode ? (
                        <>
                            <div className="contact-item flex justify-between">
                                <div className='text-black'>First Name</div>
                                <input
                                    type="text"
                                    name="first_name"
                                    value={basicFormData.firstName}
                                    onChange={(e) => setBasicFormData({ ...basicFormData, firstName: e.target.value })}
                                    className="text-gray-600 border rounded-lg px-3 py-1"
                                />
                            </div>
                            <hr />
                            <div className="contact-item flex justify-between">
                                <div className='text-black'>Last Name</div>
                                <input
                                    type="text"
                                    name="last_name"
                                    value={basicFormData.lastName}
                                    onChange={(e) => setBasicFormData({ ...basicFormData, lastName: e.target.value })}
                                    className="text-gray-600 border rounded-lg px-3 py-1"
                                />
                            </div>
                            <hr />
                            <div className="contact-item flex justify-between">
                                <div className='text-black'>Contact Number</div>
                                <input
                                    type="text"
                                    name="contact_no"
                                    value={basicFormData.contactNo}
                                    onChange={(e) => setBasicFormData({ ...basicFormData, contactNo: e.target.value })}
                                    className="text-gray-600 border rounded-lg px-3 py-1"
                                />
                            </div>
                            <hr />
                        </>
                    ) : (
                        <>
                            <div className="contact-item flex justify-between">
                                <div className='text-black'>First Name</div>
                                <div className='text-gray-600'>{profileInfo.firstName}</div>
                            </div>
                            <hr />
                            <div className="contact-item flex justify-between">
                                <div className='text-black'>Last Name</div>
                                <div className='text-gray-600'>{profileInfo.lastName}</div>
                            </div>
                            <hr />
                            <div className="contact-item flex justify-between">
                                <div className='text-black'>Contact Number</div>
                                <div className='text-gray-600'>{basicFormData.contactNo}</div>
                            </div>                           
                            <hr />
                        </>
                    )}
                    <div className="contact-item flex justify-between">
                        <div className='text-black'>Email</div>
                        <div className='text-gray-600'>{profileInfo?.email}</div>
                    </div>
                    <hr />
                    <div className="contact-item flex justify-between">
                        <div className='text-black'>Password</div>
                        <div className="flex justify-center">
                            <button className="lg:px-4 px-2 py-1 text-sm bg-teal-700 text-white rounded-lg" onClick={() => setIsModalOpen(true)}>
                                Change Password
                            </button>
                        </div>
                    </div>
                    <hr />
                </div>
            </div>
            { user.role=="THERAPIST" ? <TharapistDetails  therapistData={therapistData} setTherapistData={setTherapistData}></TharapistDetails>
                                     : <UserProfileDetails userData={userFormData} setUserData={setUserFormData}></UserProfileDetails>}
            <ChangePasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default ProfileCard;
