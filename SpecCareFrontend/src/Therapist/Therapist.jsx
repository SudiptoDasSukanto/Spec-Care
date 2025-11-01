import { useState, useEffect } from "react";
import Pagination from "../component/Pagination";
import useFetch from "../API Handle/useFetch";
import TherapistCard from "./TherapistCard";
import { FaSearch } from "react-icons/fa";
// import Lottie from 'lottie-react';
import TypewriterEffect from "./Typewriter";
import TherpaistRecomend from "./TherpaistRecomend";
// import starAnimation from '/public/star2.json';

const degrees = [
  "Medical Doctor (M.D.)",
  "Doctor of Osteopathic Medicine (D.O.)",
  "Doctor of Philosophy (Ph.D.) in Clinical Psychology",
  "Doctor of Psychology (Psy.D.) in Clinical Psychology",
  "Master of Arts (M.A.) in Behavior Analysis",
  "Master of Science (M.S.) in Behavior Analysis",
  "Master of Education (M.Ed.) in Behavior Analysis",
  "Master's degree in Speech-Language Pathology",
  "Master's degree in Occupational Therapy",
  "Bachelor's degree in Special Education",
  "Master of Social Work (MSW)",
];

const Therapist = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDegrees, setSelectedDegrees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState(
    `/auth/alltherapist?page=${currentPage - 1}&degrees=&name=`
  );
  const { data: therapists, loading, error } = useFetch(url);
  const [searchTerm, setSearchTerm] = useState("");
  const [startSearch, setStartSearch] = useState(false);

  useEffect(() => {
    let newUrl = `/auth/alltherapist?page=${currentPage - 1}`;
    newUrl += `&degrees=${selectedDegrees.join(",")}`;
    newUrl += `&name=${searchTerm}`;
    setUrl(newUrl);
  }, [currentPage, selectedDegrees, startSearch]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleDegreeChange = (degree, isChecked) => {
    if (isChecked) {
      setSelectedDegrees([...selectedDegrees, degree]);
    } else {
      setSelectedDegrees(selectedDegrees.filter((d) => d !== degree));
    }
  };

  const LoadingComponent = () => (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-green-500"></div>
    </div>
  );

  if (loading) return <LoadingComponent />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="md:mx-20 mx-10  mt-10">
      <div className="mb-4 relative md:mx-20 ">
        <input
          type="text"
          placeholder=""
          className="w-full px-4 py-2 pr-10 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={handleSearch}
        />
        <FaSearch
          onClick={() => setStartSearch(!startSearch)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
        />
        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
          {!searchTerm && <TypewriterEffect text="Search therapist by name" />}
        </span>
      </div>
      {therapists && therapists?.content && (
        <div className="flex">
          <div className="w-1/4 pr-4 mr-4">
            <button 
              onClick={() => setShowModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg mb-5 w-full flex items-center justify-between"
            >
              <span>Recommendations Using AI</span>
            </button>
            {showModal && (
              <TherpaistRecomend setShowModal={setShowModal}></TherpaistRecomend>
            )}
            <div className=" bg-blue-50 rounded-lg p-4 ">
              <h2 className="text-lg font-semibold mb-2">Filter by Degree</h2>
              <div className="space-y-2">
                {degrees.map((degree, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`degree-${index}`}
                      className="mr-2"
                      onChange={(e) =>
                        handleDegreeChange(degree, e.target.checked)
                      }
                      checked={selectedDegrees.includes(degree)}
                    />
                    <label htmlFor={`degree-${index}`} className="text-sm">
                      {degree}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full pb-10 mt-5">
            <div className=" grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 ">
              {therapists?.content.map((therapist) => (
                <TherapistCard key={therapist.id} data={therapist}>
                  /
                </TherapistCard>
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={therapists?.totalPages}
              onPageChange={handlePageChange}
              mainColor="#3b82f6"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Therapist;
