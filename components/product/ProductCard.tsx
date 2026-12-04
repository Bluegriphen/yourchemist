import StarIcon2 from '../icons/StarIcon2'
import type { Product } from '@/lib/types'
import Badge from '../ui/Badge'
import Image from 'next/image'
import photoOne from '../../public/images/image.png'

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="flex h-full max-h-141 flex-col gap-2.5 rounded-card border border-border bg-white p-5 shadow-[0px_4px_6px_0px_#41414114]">
      <div className="flex flex-col gap-[20px]">
        {/* image */}
        <div className="relative h-[242px] w-[273px] rounded-[16px] bg-[#CFCFCF]">
          <div className="absolute right-3 top-3 z-10 flex  items-end gap-[8px]">
            {product.prescriptionOnly && (
              <Badge variant="dark">Prescription Only</Badge>
            )}
            {product.saveAmount && (
              <Badge variant="danger">{product.saveAmount}</Badge>
            )}
          </div>
          <Image
            src={photoOne}
            alt={product.name || 'Product image'}
            fill
            className="object-contain"
          />
        </div>

        {/* desc */}
        <div className="flex h-full max-h-[262px] w-full max-w-67.75 flex-col gap-4">
          {/* info */}
          <div className="flex h-[198px] flex-col gap-[12px]">
            <div className="flex flex-col gap-[4px] ">
              <p className="text-[20px] font-[600] text-main">
                {product.name}
              </p>
              <p className="text-[14px] font-[400] text-gray">
                {product.description}
              </p>
              <div className="flex items-center gap-[8px] text-[14px] font-[400] text-gray">
                <span>
                  <StarIcon2 />
                </span>
                ({product.reviewCount})
              </div>
            </div>
            <div className="flex flex-col gap-[4px]">
              <p className="text-[20px] font-[500] text-main">
                £{product.price}/pack{' '}
                {product.originalPrice && (
                  <span className="text-[14px] font-[400] text-[gray]">
                    was £{product.originalPrice}
                  </span>
                )}
              </p>
              <p className="text-[14px] font-[400] text-gray">
                {product.unitInfo}
              </p>
            </div>
          </div>

          {/* button */}
          <button className="flex items-center justify-center gap-[10px] rounded-[100px] border border-primary px-[24px] py-[16px] text-[16px] font-[600] text-primary">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
