import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";
import axios from "axios";
import { Loader } from "lucide-react";
import { toast } from "react-toastify";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Handles changes in form fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setLoading(true);
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };
  
    try {
      const res = await axios.post(`${import.meta.env.VITE_Backend}/auth/messageForAdmin`, data);
      setLoading(false);
      
      if (res) { 
        toast.success("Message Sent", "Your message has been sent successfully.");
      } else {
        toast.error("Error", "There was an issue sending your message.");
      }
    } catch (error) {
      setLoading(false);
      console.log(error)
      toast.error("Error", "Failed to send the message.");
    }
  };
  return (
    <div className="mx-20 py-10 space-y-10 ">
      <div className="flex justify-between p-6">
        <div>
          <span className="text-xl font-semibold">GET IN TOUCH</span>
          <h2 className="text-2xl mt-2 mb-4">
            Visit Our Locations or Contact Us Today
          </h2>
          <h3 className="text-xl mb-2">Office</h3>
          <ul>
            <li className="flex items-center mb-2">
              <FaMapMarkerAlt className="mr-2" />
              <p>Science Complex University of Dhaka, Dhaka-1000</p>
            </li>
            <li className="flex items-center mb-2">
              <FaEnvelope className="mr-2" />
              <p>contact@speccare.com</p>
            </li>
            <li className="flex items-center mb-2">
              <FaPhoneAlt className="mr-2" />
              <p>+880 2 9670734</p>
            </li>
            <li className="flex items-center mb-2">
              <FaClock className="mr-2" />
              <p>Monday to Saturday: 9.00 to 16:00</p>
            </li>
          </ul>
        </div>
        <div className="mt-6 w-2/5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.522542962631!2d90.39650797529066!3d23.728738578685192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8ef3976bbbd%3A0x1b3140066a1d7bb8!2sDepartment%20of%20Computer%20Science%20and%20Engineering%2C%20University%20of%20Dhaka!5e0!3m2!1sen!2sbd!4v1682705931558!5m2!1sen!2sbd"
            width="100%"
            height="300"
            style={{ border: 0 }}
            className="rounded-lg"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <div className=" p-6 bg-gray-100 rounded-lg mt-6 lg:mt-0">
        <div className="ml-20">
          <span className="text-xl font-semibold">LEAVE A MESSAGE</span>
          <h2 className="text-2xl mt-2 mb-4">We love to hear from you</h2>
        </div>
        <div className="flex justify-evenly">
          <form className="w-3/5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                placeholder="E-mail"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Message
              </label>
              <textarea
                name="message"
                placeholder="Your Message"
                rows={8}
                required
                value={formData.message}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 justify-center items-center flex text-white font-medium py-2 px-4 rounded-md shadow hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
              disabled={loading}
            >
              {loading ? <Loader className="animate-spin" /> : "Submit"}
            </button>
          </form>

          <div className="space-y-4">
            <div className="flex items-center space-x-4 border-2 py-4 px-5 bg-white rounded-lg">
              <img
                src="/sukanto.png"
                alt="President"
                className="w-16 h-16 rounded-full"
              />
              <p>
                <span className="font-semibold">Sukanto Sarker</span>
                <br />
                CEO, SpecCare
                <br />
                Email: ceo@spccare.com
              </p>
            </div>
            <div className="flex items-center space-x-4 border-2 bg-white rounded-lg py-4 px-5">
              <img
                src="/diptoShaha.jpg"
                alt="Student Advisor"
                className="w-16 h-16 rounded-full"
              />
              <p>
                <span className="font-semibold">Dipto Shaha</span>
                <br />
                Tech Lead
                <br />
                Email: dipto@speccare.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
