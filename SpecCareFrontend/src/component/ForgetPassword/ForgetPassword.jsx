import { useState } from "react";
import OTPForm from "./OTP";
import ReCAPTCHA from "react-google-recaptcha";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const ForgetPassword = () => {
  const [userEmail, setUserEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [nextStep, setNextStep] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!isCaptchaVerified) {
      setCaptchaError("Please verify that you are not a robot.");
      return;
    } else setCaptchaError("");
    setIsLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_Backend}/auth/forgetPassword/${userEmail}`,
        {
          method: "POST",
        }
      );
      const data = await res.json();
      if (data.statusCodeValue == 200) {
        setNextStep(true);
      } else {
        setEmailError("This email does not belongs to any account");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-64 py-16">
      {!nextStep ? (
        <form onSubmit={handleFormSubmit} className="grid gap-4 ">
          <p className="font-semibold text-2xl text-center">Enter your email to recover your account</p>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              required
            />
          </div>
          {emailError && <p className="text-red-500 italic">{emailError}</p>}
          <ReCAPTCHA
            sitekey={"6Lcb-aYpAAAAADJLVict1FyCiey132R8qdWLon2w"}
            className="mx-auto "
            onChange={setIsCaptchaVerified}
          />
          {captchaError && (
            <p className="text-red-500 italic">{captchaError}</p>
          )}
          <Button
            type="submit"
            className={`w-full bg-[#216A70] text-white`}
            disabled={isLoading}
          >
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </Button>
        </form>
      ) : (
        <OTPForm email={userEmail}></OTPForm>
      )}
    </div>
  );
};

export default ForgetPassword;
