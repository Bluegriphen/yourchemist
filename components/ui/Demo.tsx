import { ProductCard } from "@/components/ui/ProductCard";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/data/home-data";


export function ProductsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="max-w-2xl text-2xl font-extrabold text-brand-teal sm:text-3xl">
          From Everyday Relief to Ongoing Wellbeing, Discover Trusted Medicines &{" "}
          <span className="text-brand-green">Pharmacy Essentials</span>
        </h2>
        <CarouselControls />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination indicator dots */}
      <div className="mt-6 flex justify-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
        <span className="h-1.5 w-6 rounded-full bg-brand-green" />
        <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
      </div>

      <div className="mt-6 text-center">
        <Button href="/shop">Shop Pharmacy Essentials</Button>
      </div>
    </section>
  );
}