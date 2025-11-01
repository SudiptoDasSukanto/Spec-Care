import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";

// Autism topic options
const AllOptions = [
  "Autism Awareness",
  "Early Intervention",
  "Sensory Sensitivities",
  "Social Challenges",
  "Myths & Misconceptions",
  "Autism in Adulthood",
  "Education",
  "Parenting",
];

export default function BlogTopicOptions({setTopicName}) {
  const [options, setOptions] = useState(AllOptions);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [searchIext, setSearchText] = useState();

  // Handler for selecting an option
  const handleSelect = useCallback((currentValue) => {
    if(value!=currentValue){
      setValue((prevValue) => (prevValue === currentValue ? "" : currentValue));
      setTopicName(currentValue);
    }else{
      setValue("")
      setTopicName("")
    }
    setOpen(false);
    setSearchText("")
    setOptions(AllOptions)
  }, [setTopicName,value]);
  useEffect(() => {
    if (searchIext)
      setOptions(
        AllOptions.filter((item) =>
          item?.toLowerCase()?.includes(searchIext.toLowerCase())
        )
      );
  }, [searchIext]);

  return (
    <div className="w-52 mx-auto">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between"
          >
            {value || "Select Autism topic..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <div className="p-2">
            <input
              type="text"
              placeholder="Search Autism topics..."
              className="w-full mb-2 p-2 border"
              value={searchIext}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <ul className="max-h-32 overflow-y-scroll">
              {options.map((option) => (
                <li
                  key={option}
                  className="flex items-center cursor-pointer p-2 hover:bg-gray-100"
                  onClick={() => handleSelect(option)}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === option ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option}
                </li>
              ))}
            </ul>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
BlogTopicOptions.propTypes = {
  setTopicName: PropTypes.func
};