import { FaArrowRight } from "react-icons/fa6";
import {  useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-between p-8 gap-8 mt-10 mx-10">
      <div className="h-full  rounded-md  flex items-start  flex-col p-10 bg-gray-50 ">
        <h1 className="text-3xl font-bold mb-4">
          Connecting Autism Specialists with Families for Support , Awarness
        </h1>
        <p className="text-lg text-gray-600 mb-4">
          SpecCare connects autism specialists and individuals, providing a
          user-friendly platform for communication, resource sharing, and access
          to specialized services for comprehensive care and support.
        </p>
        <button onClick={()=>navigate('/professional')} className="w-40 flex items-center justify-center border border-blue-400 text-blue-700  hover:text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-300">
          Get Started <FaArrowRight className="ml-2" />
        </button>
      </div>
      <div className=" mt-10 ">
        {/* <Lottie className='w-full px-10 hidden md:block' animationData={session} /> */}
        <img src="/autistic.png" className="rounded-md"></img>
      </div>
    </div>
  );
};

export default HeroSection;
