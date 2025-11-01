import  { useState, useEffect } from 'react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import PropTypes from 'prop-types';
const GoogleMapComponent = ({ latitude, longitude }) => {
  // Ensure latitude and longitude are numbers
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  const [mapVisible, setMapVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMapVisible(true);
    }, 500); // Delay of 0.5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    mapVisible && (
      <APIProvider apiKey={"AIzaSyB3NuBKcpu1Y3YZlw-GMnPMR-qbh6AgqQA"}>
        <Map 
          defaultZoom={16}  
          defaultCenter={{lat: lat, lng: lng}}
          center={{lat: lat, lng: lng}}
        >
          <Marker position={{lat: lat, lng: lng}} />
        </Map>
      </APIProvider>
    )
  );
};

export default GoogleMapComponent;

GoogleMapComponent.propTypes = {
  latitude: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  longitude: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
};