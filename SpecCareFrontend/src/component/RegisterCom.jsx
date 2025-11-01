import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import { userRegister } from "../API Handle/userRegiter";
import { registerTherapist } from "../API Handle/therepistRegister";
const degrees = [
  "Medical Doctor (M.D.)",
  "Doctor of Osteopathic Medicine (D.O.)",
  "Doctor of Philosophy (Ph.D.) in Clinical Psychology",
  "Doctor of Psychology (Psy.D.) in Clinical Psychology",
  "Master of Arts (M.A.) in Behavior Analysis",
  "Master of Science (M.S.) in Behavior Analysis",
  "Master of Education (M.Ed.) in Behavior Analysis",
  "Master's degree in Speech-Language Pathology",
  "Master's degree in Occupational Therapy",
  "Bachelor's degree in Special Education",
  "Master of Social Work (MSW)"
];

const RegisterCom = ({onClose}) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [wantsTherapist, setWantsTherapist] = useState(false);
  const [degree, setDegree] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError]= useState("");
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  useEffect(() => {
    if (
      firstName &&
      lastName &&
      email &&
      mobile &&
      password &&
      confirmPassword &&
      (!wantsTherapist || (degree && registrationNumber))
    ) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [
    firstName,
    lastName,
    email,
    mobile,
    password,
    confirmPassword,
    wantsTherapist,
    degree,
    registrationNumber,
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(password!= confirmPassword){
      setConfirmPasswordError("Password and Confirm Passwrod should be same");
      return;
    }
    setIsLoading(true);
    

    if(wantsTherapist){

      const res = await registerTherapist(firstName,lastName,email,mobile,password,degree,registrationNumber)
      if(res)
      {
        onClose();
        window.location.reload();
      }
    }
    else {
      console.log(firstName,lastName,email,mobile,password)
      const res = await userRegister(firstName,lastName,email,mobile,password);
      if(res){
        onClose();
        window.location.reload();
      }
    }


    setIsLoading(false);
  };

  return (
    <div className="text-teal-700 w-full">
      <p className="text-center text-2xl mb">Registration Form</p>
      <div className="w-full mx-auto overflow-y-scroll max-h-[52vh] ">
        <form
          className="md:px-8 px-8 smallest:px-0 pt-6 pb-8 mb-4"
          onSubmit={handleSubmit}
        >
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2"
              htmlFor="firstName"
            >
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              placeholder="Enter your first name"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2"
              htmlFor="lastName"
            >
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              placeholder="Enter your last name"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2"
              htmlFor="mobile"
            >
              Mobile Number
            </label>
            <input
              type="text"
              id="mobile"
              placeholder="Enter your mobile number"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              className="form-checkbox accent-teal-700"
              checked={wantsTherapist}
              onChange={(e) => setWantsTherapist(e.target.checked)}
            />
            <span className="ml-2">Wants to register as a therapist?</span>
          </div>
          {wantsTherapist && (
            <>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-md font-bold mb-2"
                  htmlFor="degree"
                >
                  Select Degree
                </label>
                <select
                  id="degree"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                >
                  <option value="">Select your degree</option>
                  {
                    degrees.map(item => {return <option key={item.id} value={item}>{item}</option>})
                  }
                </select>
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-md font-bold mb-2"
                  htmlFor="registrationNumber"
                >
                  Registration Number
                </label>
                <input
                  type="text"
                  id="registrationNumber"
                  placeholder="Enter your registration number"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                />
              </div>
            </>
          )}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                id="password"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                  <img src="/open-eye.png" alt="pass check icon" className="w-6" />
                )}
              </span>
            </div>
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                id="confirmPassword"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <span
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 cursor-pointer"
                onClick={toggleConfirmPasswordVisibility}
              >
                {showConfirmPassword ? (
                  <img src="/eye.png" className="w-6" />
                ) : (
                  <img src="/open-eye.png" alt="pass check icon" className="w-6" />
                )}
              </span>
            </div>
            {
              confirmPasswordError && <p className="text-sm italic text-red-500 ">{confirmPasswordError}</p>
            }
            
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
              {isLoading ? <Spinner /> : "Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterCom;
