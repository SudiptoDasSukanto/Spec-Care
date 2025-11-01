import { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

const generalProblems = [
  "Difficulty with Social Interactions",
  "Communication Challenges",
  "Repetitive Behaviors",
  "Sensory Sensitivities",
  "Rigid Thinking Patterns",
  "Challenges with Emotional Regulation",
  "Attention to Detail",
  "Motor Coordination Issues",
  "Sleep Difficulties",
];
const TherpaistRecomend = ({ setShowModal }) => {
  const [selectedProblems, setSelectedProblems] = useState([]);
  const [maxFee, setMaxFee] = useState(100);
  const [patientCondition, setPatientCondition] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleProblemChange = (problem) => {
    setSelectedProblems((prev) =>
      prev.includes(problem)
        ? prev.filter((p) => p !== problem)
        : [...prev, problem]
    );
  };

  const handleRecomend = async () => {
    const requestBody = {
      patientCondition: selectedProblems.join(", "),
      location: location,
      therapistFee: maxFee,
      expertise: "Speech",
    };

    try {
      const response = await fetch(
        `${import.meta.env.VITE_Backend}/auth/recommendations`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();
      if (response.ok) {
        navigate("/recommendations", { state: { recommendations: data.recommended_therapists } });
      } else {
        console.error("Failed to fetch recommendations:", data);
      }
    } catch (error) {
      console.error("Error during API call:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={() => setShowModal(false)}
      ></div>
      <div className="bg-white p-6 rounded-lg w-3/4 max-w-4xl z-10">
        <h2 className="text-xl font-bold mb-4">AI Recommendations</h2>
        <textarea
          placeholder="Patient Condition"
          className="w-full p-2 mb-4 border rounded"
          value={patientCondition}
          onChange={(e) => setPatientCondition(e.target.value)}
        />
        <div className="flex justify-between">
          <select
            className="md:w-1/3 p-2 mb-4 border rounded"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Select Location</option>
            <option value="Dhaka">Dhaka</option>
            <option value="Chittagong">Chittagong</option>
            <option value="Rajshahi">Rajshahi</option>
            <option value="Khulna">Khulna</option>
            <option value="Barisal">Barisal</option>
            <option value="Sylhet">Sylhet</option>
            <option value="Rangpur">Rangpur</option>
            <option value="Mymensingh">Mymensingh</option>
          </select>
          <div className="mb-4 w-1/2">
            <label className="block mb-2">Max Therapist Fee: ${maxFee}</label>
            <input
              type="range"
              min="200"
              max="1500"
              step="50"
              className="w-full"
              value={maxFee}
              onChange={(e) => setMaxFee(e.target.value)}
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block mb-2">
            Choose Conditions ({selectedProblems.length} selected)
          </label>
          <div className="grid grid-cols-2 gap-4">
            {generalProblems.map((problem, index) => (
              <div key={index} className="flex items-center">
                <input
                  type="checkbox"
                  id={`problem-${index}`}
                  checked={selectedProblems.includes(problem)}
                  onChange={() => handleProblemChange(problem)}
                  className="mr-2"
                />
                <label htmlFor={`problem-${index}`}>{problem}</label>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={() => setShowModal(false)}
            className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-4 rounded mr-2"
          >
            Cancel
          </button>
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
            onClick={handleRecomend}
          >
            Get Recommendations
          </button>
        </div>
      </div>
    </div>
  );
};

TherpaistRecomend.propTypes = {
  setShowModal: PropTypes.func.isRequired,
};

export default TherpaistRecomend;
