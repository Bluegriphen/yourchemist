import StatsCard from "../ui/StatsCard";
import { StateOne, StateTwo, StateThree, StatsFour } from "../icons/StatsIcon";
import { client } from "@/sanity/lib/client";
import { STATUS_QUERY } from "@/sanity/lib/queries";
import { cacheLife } from "next/cache";

const icons = [
  <StateOne key="1" />,
  <StateTwo key="2" />,
  <StateThree key="3" />,
  <StatsFour key="4" />,
];
const StatsSection = async () => {
  "use cache";
  cacheLife("hours");

  const stats: { value: string; label: string }[] =
    await client.fetch(STATUS_QUERY);
  return (
    <section className="flex justify-center w-full  mt-14 sm:mt-20 lg-mt-[100px] ">
      <div className="max-w-[1300px] w-full px-4 sm:px-6 lg:px-[32px]">
        <div className="grid grid-col-1 justify-items-center gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4  lg:gap-[208px]">
          {stats.map((stat, index) => (
            <StatsCard
              key={stat.label}
              icon={icons[index] || <StateOne />}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
