import { StatusCardProps } from "@/lib/types";
import { StateOne } from "../icons/StatsIcon";
const StatsCard = ({ icon, value, label }: StatusCardProps) => {
  return (
    <div className="flex flex-col justify-center max-w-[189px] max-h-49 w-full h-full gap-6">
      <span className="flex justify-center">{icon}</span>
      <div className="flex flex-col gap-4 text-center">
        <h2>{value}</h2>
        <p className="text-gray text-[16px] text-center ">{label}</p>
      </div>
    </div>
  );
};

export default StatsCard;
