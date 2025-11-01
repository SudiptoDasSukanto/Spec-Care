import { Star } from "lucide-react";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      name: "Dr Yunus",
      role: "Chief Advisor,Bangaldesh",
      content:
        "SpecCare makes communication with specialists seamless and stress-free. It’s the all-in-one solution we’ve been waiting for",
      image: "/drYunus.jpg",
      star: 5,
    },
    {
      id: 2,
      name: "Tedros Adhanom Ghebreyesus",
      role: "CEO, WHO",
      content:
        "The platform’s ease of use and the access to specialized support has made a huge difference in our practice. I highly recommend it to fellow specialists",
      image: "/WHO-CEO.jpg",
      star: 4,
    },
    {
      id: 3,
      name: "Kristen Essex",
      role: "Executive Director, OAR",
      content:
        "SpecCare has been a lifeline for our family. Finding the right specialists and resources for my child has never been easier.",
      image: "/oar.jpg",
      star: 5,
    },
  ];

  return (
    <div className="my-10 ">
      <p className="font-bold text-3xl text-center text-teal-600  mb-2">
        Testimonial
      </p>
      <p className="text-lg text-center italic">
        Somen option regarding speccare
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 w-[70%] mx-auto mt-6">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-[#e1eeff] flex flec-col items-center justify-center h-60 mt-20 shadow-md rounded-md p-4"
          >
            <div className=" mb-4 ">
              <div className="flex  justify-center">
                <img
                  src={testimonial.image}
                  className="-mt-32 w-40 rounded-full"
                ></img>
              </div>
              <div className="flex items-center justify-center flex-col">
                <div className="flex items-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.star
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-sm font-semibold text-gray-500 mb-2">
                  {testimonial.role}
                </p>
                <p className="text-gray-700 text-justify">{testimonial.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
