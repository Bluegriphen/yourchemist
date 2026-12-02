import { TreatmentCard } from "@/components/ui/TreatmentCard";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { Button } from "@/components/ui/Button";
import { TREATMENTS } from "@/data/home-data";


export function TreatmentsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="max-w-2xl text-2xl font-extrabold text-brand-teal sm:text-3xl">
          Looking for Better Health? Browse Our{" "}
          <span className="text-brand-green">Treatments</span> or Refill Your{" "}
          <span className="text-brand-green">Prescriptions</span> Today
        </h2>
        <CarouselControls />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {TREATMENTS.map((category) => (
          <TreatmentCard key={category.id} category={category} />
        ))}

        {/* Mobile App Promo Card */}
        <div className="relative flex h-[430px] flex-col justify-between overflow-hidden rounded-2xl bg-[#F6F9F2] p-6">
          <div>
            <h3 className="text-xl font-extrabold leading-snug text-brand-teal">
              Order your prescriptions anytime using our mobile app.
            </h3>
            <p className="mt-2 text-xs text-gray-600">
              Upload your prescription, track your order, and get medicines
              delivered to your door.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <span className="rounded-lg bg-black px-3 py-1.5 text-[11px] font-semibold text-white">
                Google Play
              </span>
              <span className="rounded-lg bg-black px-3 py-1.5 text-[11px] font-semibold text-white">
                App Store
              </span>
            </div>
          </div>

          {/* Stylized Phone Preview */}
          <div className="mx-auto mt-6 flex h-44 w-44 items-center justify-center rounded-t-[2rem] border-4 border-b-0 border-gray-900 bg-white shadow-inner">
            <span className="text-base font-extrabold">
              <span className="text-brand-teal">Your</span>
              <span className="text-brand-green">Chemist</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Button href="/treatments">View All Treatments</Button>
      </div>
    </section>
  );
}