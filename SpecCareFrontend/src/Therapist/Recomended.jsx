import { useLocation } from "react-router-dom";
import TherapistCard from "./TherapistCard";

const Recomended = () => {
  const location = useLocation();

  const { recommendations } = location.state || {};

  return (
    <div className="px-10 md:px-20 py-10">
      <p className="py-5 text-center font-semibold text-2xl">Recomendation for you</p>
    <div className="grid grid-cols-3 gap-5">
      {recommendations.map((item) => (
        <TherapistCard key={item.details?.id} data={item.details}></TherapistCard>
      ))}
    </div>
    </div>
  );
};

export default Recomended;
