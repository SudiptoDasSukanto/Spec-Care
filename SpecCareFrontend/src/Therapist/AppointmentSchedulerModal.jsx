"use client";

import { useState, useEffect } from "react";
import { format, addDays, subDays, isBefore } from "date-fns";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "react-toastify";
import axios from "axios";

const convertTo12HourFormat = (time24h) => {
  let [hours, minutes] = time24h.split(":");
  hours = parseInt(hours, 10);
  const modifier = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; 
  return `${hours}:${minutes} ${modifier}`;
};
const convertTo24HourFormat = (time12h) => {
  let [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":");
  if (modifier === "PM" && hours !== "12") {
    hours = parseInt(hours, 10) + 12;
  } else if (modifier === "AM" && hours === "12") {
    hours = "00";
  }

  return `${hours}:${minutes}`;
};
const convertTo24HourFormatWithOffset = (time12h) => {
  let [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":");

  if (modifier === "PM" && hours !== "12") {
    hours = parseInt(hours, 10) + 12;
  } else if (modifier === "AM" && hours === "12") {
    hours = "00";
  } else {
    hours = parseInt(hours, 10); // Convert to number for manipulation
  }

  hours += 2;

  if (hours >= 24) {
    hours -= 24;
  }

  return `${String(hours).padStart(2, '0')}:${minutes}`;
};
const patientConditions = [
  "Difficulty with Social Interactions",
  "Communication Challenges",
  "Repetitive Behaviors",
  "Sensory Sensitivities",
  "Rigid Thinking Patterns",
];

const locations = [
  "Dhaka",
  "Chittagong",
  "Rajshahi",
  "Khulna",
  "Barisal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

const AppointmentSchedulerModal = ({ isOpen, onClose, onlinefee, offlineFee, therapistId }) => {
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [location, setLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedMode, setSelectedMode] = useState("online");
  const [loading, setLoading] = useState(false);
  const [timeSlots, setTimeSlots] = useState([]); // For storing available slots
  const [fetchingSlots, setFetchingSlots] = useState(false); // To track API loading state

  const handleConditionChange = (condition) => {
    setSelectedConditions((prev) =>
      prev.includes(condition)
        ? prev.filter((c) => c !== condition)
        : [...prev, condition]
    );
  };

  const handlePrevDay = () => {
    if (!isBefore(subDays(selectedDate, 1), new Date())) {
      setSelectedDate((prev) => subDays(prev, 1));
    }
  };

  const handleNextDay = () => {
    setSelectedDate((prev) => addDays(prev, 1));
  };

  // Fetch available slots whenever the selected date changes
  useEffect(() => {
    const fetchAvailableSlots = async () => {
      setFetchingSlots(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_Backend}/auth/${therapistId}/available-slots`,
          {
            params: { date: format(selectedDate, "yyyy-MM-dd") },
          }
        );
        const slots = response.data.map((time) => convertTo12HourFormat(time)); // Convert to 12-hour format
        setTimeSlots(slots);
      } catch (error) {
        //toast.error("Failed to fetch available time slots");
        console.log(error);
      } finally {
        setFetchingSlots(false);
      }
    };
    if(therapistId){
    fetchAvailableSlots();}
  }, [selectedDate, therapistId]);

  const handleSubmit = async () => {
    setLoading(true);
    const userId = JSON.parse(localStorage.getItem("user")).id;
    const sessionData = {
      patientId: userId,
      therapistId: therapistId,
      patientCondition: selectedConditions.join(", "),
      location,
      sessionDate: format(selectedDate, "yyyy-MM-dd"),
      startTime: convertTo24HourFormat(selectedTime), 
      endTime: convertTo24HourFormatWithOffset(selectedTime),
      mode: selectedMode,
    };
    console.log(sessionData)
    try {
      const response = await fetch(`${import.meta.env.VITE_Backend}/auth/arrangeSession`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sessionData),
      });

      if (!response.ok) {
        throw new Error("Failed to arrange session");
      }

      const res = await response.json();
      if (res) {
        const res2 = await axios.post(
          `${import.meta.env.VITE_Backend}/auth/initiatePaymentForSession/${res.body.id}`
        );
        if (res2.data && res2.data) {
          window.location.href = res2.data;
        } else {
          toast.error("Payment initiation failed");
        }
      } else {
        toast.error("Payment initiation failed");
      }

      console.log("Session arranged successfully");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <div className="mx-auto p-4 space-y-6 h-[500px] overflow-y-scroll mr-4">
          {/* Patient Conditions */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Patient Conditions</h2>
            <div className="grid grid-cols-2 gap-4">
              {patientConditions.map((condition) => (
                <div key={condition} className="flex items-center space-x-2">
                  <Checkbox
                    id={condition}
                    checked={selectedConditions.includes(condition)}
                    onCheckedChange={() => handleConditionChange(condition)}
                  />
                  <Label htmlFor={condition}>{condition}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="flex">
            <div>
              <h2 className="text-lg font-semibold mb-2">Location</h2>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="ml-6">
              <h2 className="text-lg font-semibold mb-2">Choose Mode</h2>
              <RadioGroup value={selectedMode} onValueChange={setSelectedMode}>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="online" id="online" />
                    <Label htmlFor="online">Online</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="offline" id="offline" />
                    <Label htmlFor="offline">Offline</Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* Appointment Date */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Appointment Date</h2>
            <div className="flex items-center space-x-4">
              <Button onClick={handlePrevDay} className="bg-teal-700 hover:bg-teal-800">Previous Day</Button>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    {format(selectedDate, "PPP")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && !isBefore(date, new Date()) && setSelectedDate(date)}
                    fromDate={new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <Button onClick={handleNextDay} className="bg-teal-700 hover:bg-teal-800">Next Day</Button>
            </div>
          </div>

          {/* Appointment Time */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Appointment Time</h2>
            <Select value={selectedTime} onValueChange={setSelectedTime} disabled={fetchingSlots}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder={fetchingSlots ? "Loading..." : "Select time"} />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.length > 0 ? (
                  timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem disabled>No available slots</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <Button
            className="bg-teal-700 hover:bg-teal-800 w-full"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Scheduling..." : `Schedule - Fee: ${selectedMode === "online" ? onlinefee : offlineFee}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentSchedulerModal;
