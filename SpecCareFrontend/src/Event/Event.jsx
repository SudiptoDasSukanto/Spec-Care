import { useState } from "react";
import useFetch from "../API Handle/useFetch";
import Pagination from "../component/Pagination";
import EventCard from "./EventCard";

const Events = () => {
  const [pageNumber, setPageNumber]=useState(1);
  const {data:events, loading} = useFetch(`/auth/allEvent?page=${pageNumber-1}`);
  if(loading)
    return (
      <div className="md:max-w-screen-xl mx-auto my-10">
        <div className="p-5 text-center">
          <div className="h-8 bg-gray-300 w-64 mx-auto mb-4 rounded"></div>
        </div>
        <div className="grid mx-4 md:mx-0 md:grid-cols-3 gap-5 mb-20">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-300 h-96 w-full mb-4 rounded"></div>
              <div className="h-4 bg-gray-300 w-3/4 mb-2 rounded"></div>
              <div className="h-4 bg-gray-300 w-1/2 mb-2 rounded"></div>
              <div className="h-4 bg-gray-300 w-1/4 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  return (
    <div className="md:max-w-screen-xl mx-auto my-10">
      <div className="p-5 text-center">
        <h2 className="text-4xl  text-rose-400 font-bold ">Up Coming Events</h2>
      </div>
      <div className="grid mx-4 md:mx-0 md:grid-cols-3 gap-5 mb-20">
        {events?.content.map((event) => (
          <EventCard key={event.id} eventsData={event} />
        ))}
      </div>
      <Pagination currentPage={pageNumber} totalPages={events.totalPages} setPageNumber={setPageNumber}  mainColor={`#fb7185`}></Pagination>
    </div>
  );
};

export default Events;
