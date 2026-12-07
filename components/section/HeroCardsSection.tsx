import { HeroCardIconOne, HeroCardIconTwo } from "../icons/HeroCardIcon"
import { GrayHeroCardOne, GrayHeroCardTwo, PrimaryHeroCard } from "../ui/HeroCard"

const HeroCardsSection = () => {
  return (
    <>
   
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
       <div className="w-[648px]">
        <PrimaryHeroCard
  badgeText="Starting from £99.00"
  title="Travel Vaccination"
  description="Protect your trip with fast vaccinations for safe stress-free travel abroad anytime."
  href="/services/travel-vaccination"
  icon={<HeroCardIconOne />}
  iconClassName="top-0 right-0"
/>
       </div>
 <GrayHeroCardTwo />

       </div>



        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
       
    <GrayHeroCardOne />
<div className="w-[523px]">
<PrimaryHeroCard
  badgeText="Starting from £149.00"
  title="Weight Management"
  description="Achieve your goals with expert guidance on modern treatments today."
  href="/services/weight-management"
  icon={<HeroCardIconTwo  />}
  iconClassName="bottom-0 right-2"
/>
</div>
       </div>

    </>
  )
}

export default HeroCardsSection