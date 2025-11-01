import Lottie from "lottie-react";
import signin from "@/component/Lotte/sign in.json"

const LoginSide = ({ toggleSection }) => {
    return (
      <div className="flex flex-col justify-between h-full ">
        <div>
          <h1 className="text-white text-3xl mb-4">Welcome Back!</h1>
          <p className="text-white">Please log in to your account.</p>
          <Lottie className='w-full mt-16 px-10 ' animationData={signin} />
        </div>
        <button onClick={toggleSection} className="mx-auto text-blue-500 bg-white px-4 py-2 rounded self-start mt-auto">
          Go to Sign Up
        </button>
      </div>
    );
  };
  
  export default LoginSide;
  