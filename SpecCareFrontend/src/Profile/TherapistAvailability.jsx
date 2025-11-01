import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import PropTypes from "prop-types";

const getNextSevenDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const nextDay = new Date(today);
    nextDay.setDate(today.getDate() + i);
    const dayString = nextDay.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
    days.push({ date: nextDay, dayString });
  }
  return days;
};

const TherapistAvailability = ({ isOpen, onClose }) => {
  const [availability, setAvailability] = useState([]);

  useEffect(() => {
    const initialAvailability = getNextSevenDays().map((day) => ({
      date: day.date,
      startTime: "10:00",
      endTime: "18:00",
    }));
    setAvailability(initialAvailability);
  }, []);

  const handleTimeChange = (index, field, value) => {
    const updatedAvailability = [...availability];
    updatedAvailability[index][field] = value;
    setAvailability(updatedAvailability);
  };

  const handleSubmit = async () => {
    try {
      const userId = JSON.parse(localStorage.getItem("user")).id;
      const formattedAvailability = availability.map((item) => ({
        date: item.date.toISOString().split("T")[0],
        startTime: item.startTime,
        endTime: item.endTime,
      }));
      const response = await fetch(
        `${import.meta.env.VITE_Backend}/auth/${userId}/availability`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formattedAvailability),
        }
      );

      if (response.ok) {
        console.log("Availability submitted successfully");
        onClose(); // Close modal on success
      } else {
        console.error("Failed to submit availability");
      }
    } catch (error) {
      console.error("Error submitting availability:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose} className="">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Set Your Availability for the Next 7 Days</DialogTitle>
          <DialogClose />
        </DialogHeader>
        <div className="gap-5 h-80 pr-4 w-full overflow-y-scroll">
          {availability.map((day, index) => (
            <div key={index} className="mb-4">
              <p className="mb-2 text-lg font-medium">
                {getNextSevenDays()[index].dayString}
              </p>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label
                    htmlFor={`start-time-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    Start Time
                  </label>
                  <input
                    type="time"
                    id={`start-time-${index}`}
                    value={day.startTime}
                    onChange={(e) =>
                      handleTimeChange(index, "startTime", e.target.value)
                    }
                    className="mt-1 p-2 border border-gray-300 rounded-md w-full"
                    step="1800"
                  />
                </div>
                <div className="flex-1">
                  <label
                    htmlFor={`end-time-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    End Time
                  </label>
                  <input
                    type="time"
                    id={`end-time-${index}`}
                    value={day.endTime}
                    onChange={(e) =>
                      handleTimeChange(index, "endTime", e.target.value)
                    }
                    className="mt-1 p-2 border border-gray-300 rounded-md w-full"
                    step="1800"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <Button onClick={handleSubmit} className="mt-6 w-1/2 bg-teal-700">
            Submit Availability
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TherapistAvailability;

TherapistAvailability.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
