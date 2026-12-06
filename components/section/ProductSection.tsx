import { cacheLife } from 'next/cache'
import type { Product } from '@/lib/types'
import { client } from '@/sanity/lib/client'
import { PRODUCTS_QUERY } from '@/sanity/lib/queries'
import ProductCard from '../product/ProductCard'

const ProductSection = async () => {
  'use cache'
  cacheLife('hours')

  const products: Product[] = await client.fetch(PRODUCTS_QUERY)

  return (
    <section className="flex w-full justify-center px-4 py-14">
      <div className="flex w-full max-w-[1318px] flex-col gap-6">
        <h2>
          From Everyday Relief to Ongoing Wellbeing, Discover Trusted Medicines
          &amp; <span className="text-primary">Pharmacy Essentials</span>
        </h2>
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductSection
