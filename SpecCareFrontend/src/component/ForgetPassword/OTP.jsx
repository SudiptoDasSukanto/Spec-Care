import { useState } from "react";
import PropTypes from "prop-types";
import SetNewPassword from "./SetNewPassword";


function OTPForm({ email }) {
  const [nextStep, setNextStep] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [otpError, setOTPError] = useState("");

  async function handleFormSubmit(e) {
    e.preventDefault();
    const otpValue = otp.join("");
    console.log("OTP Value:", otpValue);
    if (!otpValue) return;
    try {
      const res = await fetch(`${import.meta.env.VITE_Backend}/auth/verifyOtp`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          otp: otpValue,
        }),
      });
      const data = await res.json();
      if (data.statusCodeValue == 200) {
        setNextStep(true);
      } else {
        setOTPError("This email does not belongs to any account");
      }
    } catch (error) {
      console.log(error);
    }
  }

  function handleInputChange(index, value) {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  }

  return (
    <>
      {!nextStep && (
        <form onSubmit={handleFormSubmit} className="grid gap-4">
          <div className="flex flex-col justify-center items-center mb-6 mt-2">
            <label
              htmlFor="otp"
              className="mb-2 text-md font-bold text-gray-700"
            >
              Enter OTP
            </label>
            <div className="flex space-x-2">
              {[0, 1, 2, 3,4,5].map((index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  className="w-12 h-12 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={otp[index]}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                />
              ))}
            </div>
            {otpError && <p className="text-red-500 italic">{otpError}</p>}
            <div className="mt-4 text-center text-sm text-gray-600">
              OTP has been sent to {email}
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-[#216A70]  hover:bg-[#15474c] text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Verify OTP
          </button>
        </form>
      )}
      {nextStep && <SetNewPassword email={email}></SetNewPassword>}
    </>
  );
}

export default OTPForm;

OTPForm.propTypes = {
  email: PropTypes.string.isRequired,
};
