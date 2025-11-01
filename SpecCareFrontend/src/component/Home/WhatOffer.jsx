import { Card, CardContent, CardTitle } from "@/components/ui/card";
import Lottie from "lottie-react";
import thec2 from "@/component/Lotte/tech2.json";
import awareness from "@/component/Lotte/awareness.json";
import session from "@/component/Lotte/session.json";

const WhatOffer = () => {
  const offers = [
    {
      title: "Specialized Care",
      image: session,
      description:
        "Expert medical attention tailored to individual needs. Personalized treatment plans for optimal health outcomes.",
    },
    {
      title: "Advanced Technology",
      image: thec2,
      description:
        "State-of-the-art medical equipment and diagnostics. Cutting-edge solutions for accurate and efficient care.",
    },
    {
      title: "Awareness",
      image: awareness,
      description:
        "Our platform aims to raise awareness about spectrum disorders by offering resources, expert insights, and community support.",
    },
  ];

  return (
    <div className="p-8  ">
      <div>
        <h2 className="text-3xl font-bold mb-6 text-center text-teal-700 ">
          What SpecCare Offers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-[70%] mx-auto">
          {offers.map((offer, index) => (
            <Card key={index} className="flex flex-col h-full">
              <Lottie
                className="w-full my-2 px-4"
                animationData={offer.image}
              />
              <CardContent className="flex-grow flex flex-col justify-between px-4">
                <CardTitle className="text-xl font-semibold mb-2">
                  {offer.title}
                </CardTitle>
                <p className="text-gray-600 text-sm">{offer.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatOffer;
