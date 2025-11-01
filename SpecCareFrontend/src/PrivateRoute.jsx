import PropTypes from "prop-types";
import { useEffect } from "react";
import { useState } from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    setUser(JSON.parse(localStorage.getItem("user")));
    setLoading(false);
  }, []);
  if (loading) {
    return (
      <div className="flex h-screen justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
        <span className=" text-7xl loading loading-bars loading-lg "></span>
      </div>
    );
  }
  if (user) return children;
  return <Navigate to={"/"}></Navigate>;
};
PrivateRoute.propTypes = {
  children: PropTypes.object,
};
export default PrivateRoute;
