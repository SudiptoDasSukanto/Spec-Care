"use client";
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const UserProfileCard = ({firstName,lastName,image,role}) => {
  const [showDialog, setShowDialog] = useState(false);
  const pickerRef = useRef(null);
  const handleClickOutside = (event) => {
    if (pickerRef.current && !pickerRef.current.contains(event.target)) {
     setShowDialog(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);




  const handleLogOut = async()=>{
    try{
       localStorage.clear();
       window.location.reload();

    }catch(error){
      toast.error("Something went wrong. Try again.");
    }
  }

  function renderAvatar(size=7) {
    if (image) {
      return <img src={image} alt="avatar" className="rounded-full w-full h-full object-cover object-center" />;
    } else {
      const initial = firstName?.charAt(0)?.toUpperCase();
      return (
        <div className={`w-${size} h-${size} rounded-full bg-[#216a70] flex items-center justify-center text-lg text-white`}>
          {initial}
        </div>
      );
    }
  }
  return (
    <div>
    <div className="flex items-center px-2 py-1 border rounded-lg   bg-white">
      <div className="relative">
        <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-gray-200">
          { renderAvatar() }
        </div>
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></span>
      </div>

      <div className="ml-4 hidden xl:block">
        <div className="text-xs font-semibold text-gray-900">{firstName +" "+lastName}</div>
        <div className="text-gray-500 text-xs">{role}</div>
      </div>
      <button 
     
      onClick={()=> setShowDialog(true)}
      className="ml-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-6 h-6 text-gray-400"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>
      
    </div>
    {showDialog && 
     <div className='shadow-md border-2 md:w-64 w-56 my-4 mr-6 lg:mr-24 rounded  absolute right-0 bg-white z-10' ref={pickerRef} >
        <div className="border-b-2 px-4 py-2 flex items-center">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
            { renderAvatar(10) }
          </div>
          <div className='ml-4'>
            <p className=" text-base font-semibold text-gray-900">{firstName + " "+lastName}</p>
            <p className="text-gray-500">{role}</p>
          </div>
        </div>
        <div className='px-4 py-2 border-b-2 text-black hover:bg-gray-100'>
          <Link to='/profile'> 
            Profile
          </Link>
        </div>
        <div className='px-4 py-2 border-b-2 text-black hover:bg-gray-100'>
          <Link to='/history'> 
            History
          </Link>
        </div>
        {
          role === "ADMIN" && <div className='px-4 py-2 border-b-2 text-black hover:bg-gray-100'>
            <Link to='/admin'> 
              Dashboard
            </Link>
          </div>
        }
        <div className='pl-4 py-2 hover:bg-gray-100'>
          <button onClick={handleLogOut} className='flex justify-between items-center w-full '>
            <p className=' text-red-600'> Sign Out </p>
            <div className='mr-5'>
              <img src="https://jobsnavi.obs.eu-de.otc.t-systems.com/apps/auth/public/logout.png" alt="logout image"/> 
            </div>
          </button>
        </div>
     </div>}
     </div>
  );
};

export default UserProfileCard;
