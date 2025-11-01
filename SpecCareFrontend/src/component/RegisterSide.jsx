import Lottie from "lottie-react";
import register from "@/component/Lotte/sign in.json"

const RegisterSide = ({ toggleSection }) => {
    return (
      <div className="flex flex-col justify-between h-full ">
        <div>
          <h1 className="text-white text-3xl mb-4">Join Us Today!</h1>
          <p className="text-white ">Create an account and start your journey.</p>
          <Lottie className='w-full mt-16 pb-2 px-10' animationData={register} />
        </div>
        <button onClick={toggleSection} className="mx-auto  text-blue-500 bg-white px-4 py-2 rounded self-start mt-auto">
          Go to Login
        </button>
      </div>
    );
  };
  
  export default RegisterSide;
  