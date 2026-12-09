import { cacheLife } from "next/cache";
import type { Product } from "@/lib/types";
import { client } from "@/sanity/lib/client";
import { PRODUCTS_QUERY } from "@/sanity/lib/queries";
import ProductCarousel from "../product/ProductCarousel";

const ProductSection = async () => {
  "use cache";
  cacheLife("hours");

  const products: Product[] = await client.fetch(PRODUCTS_QUERY);

  return (
    <section className="flex w-full justify-center px-4 py-14">
      <div className="w-full max-w-[1318px]">
        <ProductCarousel products={products} />
      </div>
    </section>
  );
};

export default ProductSection;
