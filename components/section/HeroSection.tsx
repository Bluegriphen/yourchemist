"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";
import HeroCard from "../ui/HeroCard";
import { HeroCardIconOne, HeroCardIconTwo } from "../icons/HeroCardIcon";
import PrimaryHeroCard from "../ui/HeroCard";



export function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative z-10 pb-14 pt-10 md:pt-14">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-extrabold leading-[1.1] text-brand-teal sm:text-6xl">
            Manage Your <br />
            <span className="text-brand-green">Health</span> with Ease.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm text-gray-800 sm:text-base">
            From common ailments to daily medications, our pharmacists provide
            professional guidance and prescriptions delivered safely to you.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-7 flex max-w-lg items-center rounded-full bg-white p-1.5 shadow-md"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What condition are you looking for?"
              className="w-full bg-transparent px-4 text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
            <Button type="submit" className="px-6">
              Search
            </Button>
          </form>
        </div>

       <div className="grid grid-cols-1 md:grid-cols-12 gap-[20px]">
       <PrimaryHeroCard
  badgeText="Starting from £99.00"
  title="Travel Vaccination"
  description="Protect your trip with fast vaccinations for safe stress-free travel abroad anytime."
  href="/services/travel-vaccination"
  icon={<HeroCardIconOne />}
  iconClassName="top-0 right-0"
/>
<PrimaryHeroCard
  badgeText="Starting from £149.00"
  title="Weight Management"
  description="Achieve your goals with expert guidance on modern treatments today."
  href="/services/weight-management"
  icon={<HeroCardIconTwo  />}
  iconClassName="bottom-0 right-2"
/>
       </div>

        <div className="mt-8 text-center">
          <Button href="/services">View All Services</Button>
        </div>
      </div>
    </section>
  );
}