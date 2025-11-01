import { useState } from "react";
import LoginCom from "./component/LoginCom";
import LoginSide from "./component/LoginSide";
import RegisterCom from "./component/RegisterCom";
import RegisterSide from "./component/RegisterSide";

const LoginRegister = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleSection = () => {
    setIsLogin(!isLogin);
  };

  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="modal-overlay"
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={handleOutsideClick}
    >
      <div className="relative w-full max-w-4xl bg-white p-8 rounded-lg shadow-lg">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="text-2xl absolute top-[-2rem] right-[-2rem] bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow-md"
        >
          &times;
        </button>

        {/* Content */}
        <div className="flex w-full h-full">
          <div className="w-[40%] bg-[#17784b] p-8 flex items-center justify-center">
            {isLogin ? <LoginSide toggleSection={toggleSection} /> : <RegisterSide toggleSection={toggleSection} />}
          </div>
          <div className="w-[60%] p-8">
            {isLogin ? <LoginCom  onClose={onClose}/> : <RegisterCom onClose={onClose} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRegister;
