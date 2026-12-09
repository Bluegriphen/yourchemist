import React from "react";
import { GrayHeroCardOne, GrayHeroCardTwo, PrimaryHeroCard } from "../ui/HeroCard";
import { HeroCardIconOne, HeroCardIconTwo } from "../icons/HeroCardIcon";

const HeroCardsSection = () => {
  return (
    <div className="relative z-10 flex justify-center  w-full px-4 sm:px-6 lg:px-8 mt-8 lg:mt-[100px]">
      <div className="w-full max-w-[1321px] h-auto top-[712px] flex flex-col gap-[20px]">
        {/* row 1 */}
        <div className="flex flex-col lg:flex-row gap-[20px]">
          <div className="bg-primary w-full lg:w-[49.8%] min-h-[216px] rounded-[20px] relative overflow-hidden">
            <PrimaryHeroCard
              badgeText="Starting from £99.00"
              title="Travel Vaccination"
              description="Protect your trip with fast vaccinations for safe stress-free travel abroad anytime."
              href="/services/travel-vaccination"
              icon={<HeroCardIconOne />}
              iconClassName="top-0 right-0"
            />
          </div>
          <div className="bg-secondary w-full lg:w-[50.2%] min-h-[216px] rounded-[20px] relative overflow-hidden">
            <GrayHeroCardOne />
          </div>
        </div>

        {/* row 2 */}
        <div className="flex flex-col lg:flex-row gap-[20px]">
          <div className="bg-secondary w-full lg:w-[59.8%] min-h-[216px] rounded-[20px] relative overflow-hidden">
            <GrayHeroCardTwo />
          </div>
          <div className="bg-primary w-full lg:w-[40.2%] min-h-[216px] rounded-[20px] relative overflow-hidden">
            <PrimaryHeroCard
              badgeText="Starting from £149.00"
              title="Weight Management"
              description="Achieve your goals with expert guidance on modern treatments today."
              href="/services/weight-management"
              icon={<HeroCardIconTwo />}
              iconClassName="bottom-0 right-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroCardsSection;
