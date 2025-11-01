import { useEffect, useRef, useState } from "react";
import GoogleMapComponent from "./GoogleMap";
import { GrMapLocation } from "react-icons/gr";
import PropTypes from 'prop-types';

const MapModal = ({
  isOpen,
  onClose,
  locationInfo ={},
  setLocation,
  setLocationInfo,
  children
}) => {
  console.log(locationInfo)

  const locationInputRef = useRef(null);
  const latInputRef = useRef(null);
  const longInputRef = useRef(null);
  const areaInputRef = useRef(null);
  const cityInputRef = useRef(null);
  const countryInputRef = useRef(null);
  const stateInputRef = useRef(null);
  const zipCodeInputRef = useRef(null);
  const houseNumberInputRef = useRef(null);
  const streetInputRef = useRef(null);

  const [latitude, setLatitude] = useState(locationInfo?.latitude || "");
  const [longitude, setLongitude] = useState(locationInfo?.longitude || "");

  const [area, setArea] = useState(locationInfo?.area || "");
  const [city, setCity] = useState(locationInfo?.city || "");
  const [country, setCountry] = useState(locationInfo?.country || "");
  const [state, setState] = useState(locationInfo?.state || "");

  const [houseNumber, setHouseNumber] = useState(locationInfo?.house || "");
  const [street, setStreet] = useState(locationInfo?.street || "");
  const [zipCode, setZipCode] = useState(locationInfo?.zip || "");


  useEffect(() => {
    if (!isOpen) return; 

    const loadScript = (url) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${url}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.type = "text/javascript";
        script.src = url;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const apiKey = "AIzaSyB3NuBKcpu1Y3YZlw-GMnPMR-qbh6AgqQA";

    const initializeAutocomplete = () => {
      if (!window.google || !window.google.maps || !window.google.maps.places) {
        console.error('Google Maps API not loaded');
        return;
      }

      try {
        const autocomplete = new window.google.maps.places.Autocomplete(
          locationInputRef.current,
          {
            types: ["geocode", "establishment"],
          }
        );
        autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();
          if (!place.geometry) {
            console.warn('Place details not available');
            return;
          }
          const lat = place.geometry.location.lat();
          const lng = place.geometry.location.lng();
    
          const getAddressComponent = (type) => {
            const component = place.address_components.find((comp) =>
              comp.types.includes(type)
            );
            return component ? component.long_name : '';
          };
    
          const area = getAddressComponent("neighborhood");
          const city = getAddressComponent("locality");
          const country = getAddressComponent("country");
          const state = getAddressComponent("administrative_area_level_1");
          const zipCode = getAddressComponent("postal_code");
          const houseNumber = getAddressComponent("street_number");
          const street = getAddressComponent("route");
    
          if (latInputRef.current) latInputRef.current.value = lat.toString();
          if (longInputRef.current) longInputRef.current.value = lng.toString();
          if (areaInputRef.current) areaInputRef.current.value = area;
          if (cityInputRef.current) cityInputRef.current.value = city;
          if (countryInputRef.current) countryInputRef.current.value = country;
          if (stateInputRef.current) stateInputRef.current.value = state;
          if (zipCodeInputRef.current) zipCodeInputRef.current.value = zipCode;
          if (houseNumberInputRef.current) houseNumberInputRef.current.value = houseNumber;
          if (streetInputRef.current) streetInputRef.current.value = street;
    
          setLatitude(lat.toString());
          setLongitude(lng.toString());
          setArea(area);
          setCity(city);
          setCountry(country);
          setState(state);
          setZipCode(zipCode);
          setHouseNumber(houseNumber);
          setStreet(street);
        });
      } catch(error) {
        console.error('Error initializing autocomplete:', error);
      }
    };

    const loadGoogleMapsScript = async () => {
      try {
        await loadScript(`https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`);
        initializeAutocomplete();
      } catch (error) {
        console.error('Error loading Google Maps script:', error);
      }
    };

    loadGoogleMapsScript();

    return () => {
      // Remove the script when component unmounts
      const script = document.querySelector(`script[src^="https://maps.googleapis.com/maps/api/js"]`);
      if (script) {
        document.head.removeChild(script);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    //console.log(latitude);
    //console.log(longitude);
  }, [latitude,locationInfo]);


  const handleLatitudeChange = (event) => {
    setLatitude(event.target.value);
  };

  const handleLongitudeChange = (event) => {
    setLongitude(event.target.value);
  };

  //------------radio button--------------------
  const [selectedValue, setSelectedValue] = useState("option1");

  const handleRadioChange = (value) => {
    setSelectedValue(value);
  };

  const handleSaveButton = () => {
    const companyLocationInfo = {
      house: houseNumber,
      street: street,
      area: area,
      city: city,
      state: state,
      country: country,
      zip: zipCode,
      latitude: latitude,
      longitude: longitude,
    };
    ////console.log(companyLocationInfo)
    setLocationInfo(companyLocationInfo);
    setLocation(`${houseNumber} ${street} ${area} ${city} ${state} ${zipCode} ${country} `);
    onClose();
  };

  const styles = {
    radioGroup: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",

      borderRadius: "8px",
      paddingTop: "10px",
    },
    radioButton: {
      display: "flex",
      alignItems: "center",
    },
    radioLabel: {
      marginLeft: "8px",
      fontSize: "12px",
      color: "#333",
    },
  };

  useEffect(() => {
    
  }, [ latitude]);

  const googleMapLatitude = latitude || "40.7614327";
  const googleMapLongitude = longitude || "-73.97762159999999";
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-slate-100 rounded-lg py-8 pr-3 md:px-6 w-full sm:w-[70%] h-[90%] lg:h-auto overflow-auto mx-6">
        {children}

        <div className=" grid grid-cols-1 md:grid-cols-2  md:grid-rows-1 w-full gap-6 px-4 mb-4 ">
          {/* Left Map */}
          <div className="w-full bg-white h-[600px]  md:h-auto m-3 rounded-lg flex flex-col">
            {/* Choose Location Option */}

            <div className="w-auto m-3 p-3 bg-white rounded-lg mt-2 mb-4">
              <div>
                <div className="text-sm text-teal-700">
                  <label htmlFor="location">Search Location</label>
                </div>
                <div className="relative mt-2">
                  <span className="absolute inset-y-0 left-0 top-0 flex items-center pl-2">
                    <GrMapLocation className="text-teal-700" />
                  </span>
                  <input
                    className={`shadow appearance-none text-sm placeholder:text-[#0e4f4970] border rounded w-full py-2 px-3 pl-10 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    type="text"
                    id="location"
                    placeholder="Enter Location"
                    ref={locationInputRef}
                  />
                </div>

                <div className="w-full mt-1 mb-[-6px]">
                  <div
                    style={styles.radioGroup}
                    className="flex gap-2 flex-wrap"
                  >
                    <div style={styles.radioButton}>
                      <input
                        type="radio"
                        id="option1"
                        value="option1"
                        checked={selectedValue === "option1"}
                        onChange={() => handleRadioChange("option1")}
                      />
                      <label htmlFor="option1" style={styles.radioLabel}>
                        All
                      </label>
                    </div>

                    <div style={styles.radioButton}>
                      <input
                        type="radio"
                        id="option2"
                        value="option2"
                        checked={selectedValue === "option2"}
                        onChange={() => handleRadioChange("option2")}
                      />
                      <label htmlFor="option2" style={styles.radioLabel}>
                        Establishments
                      </label>
                    </div>

                    <div style={styles.radioButton}>
                      <input
                        type="radio"
                        id="option3"
                        value="option3"
                        checked={selectedValue === "option3"}
                        onChange={() => handleRadioChange("option3")}
                      />
                      <label htmlFor="option3" style={styles.radioLabel}>
                        Address
                      </label>
                    </div>
                    <div style={styles.radioButton}>
                      <input
                        type="radio"
                        id="option4"
                        value="option4"
                        checked={selectedValue === "option4"}
                        onChange={() => handleRadioChange("option4")}
                      />
                      <label htmlFor="option4" style={styles.radioLabel}>
                        Geocode
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/*--------------------------- Show Map----------------------- */}
            <div className="flex-grow">
              <GoogleMapComponent
                latitude={googleMapLatitude}
                longitude={googleMapLongitude}
              />
            </div>
          </div>
          {/* Right Location */}
          <div className="w-full md:h-auto bg-white m-3 rounded-lg">
            <div className="w-[80%] mx-auto mt-10">
              <div className="mb-4 relative">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="houseNumber"
                    >
                      House Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="houseNumber"
                        placeholder="House Number"
                        ref={houseNumberInputRef}
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Street and Area */}

              <div className="mb-4 relative">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="street"
                    >
                      Street
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="street"
                        placeholder="Street"
                        ref={streetInputRef}
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="area"
                    >
                      Area
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="area"
                        placeholder="Area"
                        ref={areaInputRef}
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* City and States */}
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex flex-col w-full items-start">
                  <label
                    className="block text-gray-700 text-md font-bold mb-2"
                    htmlFor="street"
                  >
                    City
                  </label>

                  <input
                    type="text"
                    id="city"
                    placeholder="City"
                    ref={cityInputRef}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    readOnly
                  />
                </div>
                <div className="flex flex-col w-full items-start">
                  <label
                    className="block text-gray-700 text-md font-bold mb-2"
                    htmlFor="state"
                  >
                    State
                  </label>

                  <input
                    type="text"
                    id="state"
                    placeholder="State"
                    ref={stateInputRef}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    readOnly
                  />
                </div>
              </div>

              {/* Zipcode and Country */}

              <div className="flex flex-col lg:flex-row gap-4 mt-4">
                <div className="flex flex-col w-full items-start">
                  <label
                    htmlFor="country"
                    className="block text-gray-700 text-md font-bold mb-2"
                  >
                    Zip Code
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    placeholder="Zip Code"
                    ref={zipCodeInputRef}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                  />
                </div>

                <div className="flex flex-col w-full items-start">
                  <label
                    htmlFor="country"
                    className="block text-gray-700 text-md font-bold mb-2"
                  >
                    Country
                  </label>
                  <input
                    type="text"
                    id="country"
                    placeholder="Branch Country"
                    ref={countryInputRef}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    readOnly
                  />
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-4 mt-4">
                <div className="flex flex-col w-full items-start">
                  <label
                    htmlFor="coordinates"
                    className="block text-gray-700 text-md font-bold mb-2"
                  >
                    Latitude
                  </label>
                  <input
                    type="text"
                    placeholder="Latitude"
                    id="lat"
                    ref={latInputRef}
                    onChange={handleLatitudeChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                  />
                </div>
                <div className="flex flex-col w-full items-start">
                  <label
                    htmlFor="coordinates"
                    className="block text-gray-700 text-md font-bold mb-2"
                  >
                    Longitude
                  </label>
                  <input
                    type="text"
                    id="long"
                    placeholder="Longitude"
                    ref={longInputRef}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                    onChange={handleLongitudeChange}
                  />
                </div>
              </div>

              <div className="flex w-full justify-center mt-6 mb-4">
                <button
                 
                  onClick={handleSaveButton}
                  className={`h-10 w-1/3 ${
                    "bg-[#216A70] hover:bg-slate-700"
                  } text-white rounded-lg mr-5`}
                >
                  Save
                </button>
                <button
                  className={`h-10 w-1/3  border-2 border-slate-200 rounded-lg `}
                  onClick={onClose}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapModal;

MapModal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  children: PropTypes.node,
  setLocation: PropTypes.func,
  setLocationInfo: PropTypes.func,
  locationInfo:PropTypes.object
};