import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import { loginHandler } from "../API Handle/loginHandler";
import ForgetPassword from "./ForgetPassword/ForgetPassword";

const LoginCom = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgetPassword, setShowForgetPassword] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  useEffect(() => {
    if (email.length > 0 && password.length > 0) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [email, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let valid = true;

    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else {
      setPasswordError("");
    }
    if (!valid) return;
    setIsLoading(true);
    const result = await loginHandler(email, password);
    console.log(result);
    if (result) {
      onClose();
      window.location.reload();
    }
    setIsLoading(false);
  };

  return (
    <div className=" text-teal-700 w-full">
      {!showForgetPassword ? (
        <>
          <div className="w-full flex h-12 justify-center  text-teal-700">
            <button className="text-sm w-28 lg:w-36 rounded-lg flex justify-center border-2 border-slate-200 mr-3 ">
              <img
                className="my-auto mr-3"
                src="https://jobsnavi.obs.eu-de.otc.t-systems.com/apps/auth/public/google.png"
                alt="googleimage"
              />
              <div className="my-auto font-bold">Google</div>
            </button>
            {/* <button className="text-sm w-28 lg:w-36 rounded-lg flex justify-center border-2 border-slate-200">
              <img
                className="my-auto mr-3"
                src="https://jobsnavi.obs.eu-de.otc.t-systems.com/apps/auth/public/apple.png"
                alt="appleimage"
              />
              <div className="my-auto font-bold">Iphone</div>
            </button> */}
          </div>
          <div className="w-full flex h-8 justify-center items-center mt-4">
            <div className="bg-slate-200 w-14 lg:w-20 h-[1px]"></div>
            <div className="text-sm w-36 text-center px-1">Continue with</div>
            <div className="bg-slate-200 w-14 lg:w-20 h-[1px]"></div>
          </div>

          <div className="w-[80%] mx-auto mt-4">
            <form
              className=" smallest:px-0 pt-6 pb-8 mb-4"
              onSubmit={handleSubmit}
            >
              <div className="mb-4 relative">
                <label
                  className="block text-gray-700 text-md font-bold mb-2"
                  htmlFor="email"
                >
                  Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                    <img
                      src="https://jobsnavi.obs.eu-de.otc.t-systems.com/apps/auth/public/emailicon.png"
                      alt="emailicon"
                    />
                  </span>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    className={`shadow appearance-none border ${
                      emailError ? "border-red-500" : ""
                    } rounded w-full py-2 px-3 pl-10 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {emailError && (
                  <p className="text-red-500 text-xs italic">emailError</p>
                )}
              </div>
              <div className="mb-4 relative">
                <label
                  className="block text-gray-700 text-md font-bold mb-2"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                    <img
                      src="https://jobsnavi.obs.eu-de.otc.t-systems.com/apps/auth/public/passwordicon.png"
                      alt="passwordicon"
                    />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    id="password"
                    className={`shadow appearance-none border ${
                      passwordError ? "border-red-500" : ""
                    } rounded w-full py-2 px-3 pl-10 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 cursor-pointer"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <img src="/eye.png" className="w-6" />
                    ) : (
                      <img
                        src="/open-eye.png"
                        alt="pass check icon"
                        className="w-6"
                      />
                    )}
                  </span>
                </div>
                {passwordError && (
                  <p className="text-red-500 text-xs italic">{passwordError}</p>
                )}
              </div>
              <div className="mb-4 flex items-center justify-between">
                <label className="flex items-center text-gray-700 text-sm">
                  <input
                    type="checkbox"
                    className="form-checkbox accent-teal-700"
                    placeholder="Your password"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className="ml-2">Remember Me</span>
                </label>
                <div
                  onClick={() => {
                    setShowForgetPassword(true);
                  }}
                  className="inline-block align-baseline text-sm text-slate-500 hover:text-[#216A70]"
                >
                  Forget Password
                </div>
              </div>
              <div className="flex items-center justify-between">
                <button
                  disabled={isButtonDisabled}
                  className={`w-full ${
                    isButtonDisabled || isLoading
                      ? "bg-gray-400"
                      : "hover:bg-[#216A70] bg-slate-700"
                  } text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline`}
                  type="submit"
                >
                  {isLoading ? <Spinner /> : "Log In"}
                </button>
              </div>
            </form>
          </div>
          {/* <div className="w-full my-2 flex flex-col items-center">
            <div className="text-sm text-slate-400 m-auto">{`Don't have Account`}</div>
            <div className="text-sm font-bold text-[#216A70] m-auto">
              <button>Create Your Account</button>
            </div>
          </div> */}
        </>
      ) : (
        <ForgetPassword
          setShowForgetPassword={setShowForgetPassword}
        ></ForgetPassword>
      )}
    </div>
  );
};

export default LoginCom;
