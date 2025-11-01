import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const useFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const base_url = import.meta.env.VITE_Backend;

  const fetchData = useCallback(async () => {
    try { 
      setLoading(true);
      const response = await axios.get(`${base_url}${endpoint}`, {
      //   withCredentials: true,
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: `Bearer ${localStorage.getItem("token")}`,
      //   },
      });

      if (response.status === 304) {
        console.log("Data not modified, using cached data.");
        return; 
      }

      if (response.status !== 200) {
        throw new Error(`Failed to fetch data: ${response.status}`);
      }

      setData(response.data);
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log("Request canceled:", error.message);
      } else if (error.response) {
        console.error("Error response:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response from server:", error.request);
      } else {
        console.error("Request error:", error.message);
      }
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
    const source = axios.CancelToken.source();
    return () => {
      source.cancel("Request canceled by cleanup");
    };
  }, [endpoint, fetchData]);

  return { data, loading,setData, refetch: fetchData  };
};

export default useFetch;
