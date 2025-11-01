import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PropTypes from "prop-types";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function RegisterEvent({ eventId, fee, open, setOpen }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e, payment) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_Backend}/auth/registerForEvent`,
        {
          eventId: eventId,
          userId: user.id,
        }
      );
      if (response.data.id) {
        setOpen(false);
        if (payment) {
          const res = await axios.post(
            `${import.meta.env.VITE_Backend}/auth/initiatePaymentForEvent/${response.data.id}`
          );
          //console.log(res);
          if (res.data && res.data) {
            window.location.href = res.data;
          } else {
            toast.error("Payment initiation failed");
          }
        }
        const Eventitem = JSON.parse(localStorage.getItem("eventResiterd")) || [];
        Eventitem.push(eventId);
        localStorage.setItem("eventResiterd", JSON.stringify(Eventitem));
      } else {
        toast.error("Registration failed");
      }
    } catch (err) {
      toast.error(
        "Registration failed: " + (err.message || "An error occurred")
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className={`fixed inset-0 z-50 ${
        open ? "flex" : "hidden"
      } items-center justify-center`}
    >
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={() => setOpen(false)}
      ></div>
      <div className="bg-white rounded-lg shadow-xl z-10 w-full max-w-md">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Event Registration</h2>
          <p className="text-gray-600 mb-6">
            Please fill out the registration form below.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setOpen(false);
            }}
          >
            <div className="space-y-4">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  value={user.firstName + " " + user.lastName}
                  readonly
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={user.email}
                  readonly
                />
              </div>
            </div>
            <div className="mt-6">
              {parseFloat(fee) == 0 ? (
                <button
                  type="submit"
                  className="w-full px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  onClick={(e) => handleSubmit(e, false)}
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Registration"}
                </button>
              ) : (
                <button
                  onClick={(e) => handleSubmit(e, true)}
                  type="submit"
                  className="w-full px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  disabled={loading}
                >
                  {loading ? "Processing..." : `Pay ${fee}`}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

RegisterEvent.propTypes = {
  eventId: PropTypes.string,
  fee: PropTypes.string,
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
};
