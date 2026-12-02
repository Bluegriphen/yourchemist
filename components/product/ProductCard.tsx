import Badge from "../ui/Badge";
import { Product } from "@/lib/types";
import photoOne from "../../public/images/image.png";
import Image from "next/image";
import StarIcon2 from "../icons/StarIcon2";
//
const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="flex flex-col justify-between gap-[10px] rounded-[20px] border border-[#E8E8E8] bg-white p-4 shadow-[0px_4px_6px_0px_#41414114] transition">
      <div>
        
        <div className="relative mb-4 flex h-[242px] w-full items-center justify-center rounded-xl bg-[#CFCFCF4D] p-4">
          <div className="absolute top-2.5 right-2.5 z-10 flex flex-wrap gap-1.5">
            {product.prescriptionOnly && (
              <Badge variant="dark">Prescription Only</Badge>
            )}
            {product.saveAmount && (
              <Badge variant="danger">{product.saveAmount}</Badge>
            )}
          </div>

          <div className="relative h-full w-full">
            <Image
              src={ photoOne}
              alt={product.name}
              fill
              className="object-contain"
            />
          </div>
        </div>

       
        <div className="flex flex-col gap-3">
          <div>
            <h3 className="text-[20px] font-semibold text-[#0A2520]">
              {product.name}
            </h3>
            <p className="mt-1 text-[14px] font-normal text-gray-500">
              {product.description}
            </p>

            
            <div className="mt-2 flex items-center gap-1.5 text-[14px] text-gray-500">
              <div className="flex items-center gap-0.5">
                <StarIcon2 />
              </div>
              <span>({product.reviewCount})</span>
            </div>
          </div>

          
          <div className="flex flex-col gap-1 ">
            <div className="flex items-baseline gap-2">
              <span className="text-[22px] font-semibold text-[#1B7A43]">
                £{product.price}/pack
              </span>
              {product.originalPrice && (
                <span className="text-[14px] font-normal text-gray-500 line-through">
                  was £{product.originalPrice}
                </span>
              )}
            </div>
            <p className="text-[14px] font-normal text-gray-500">
              {product.unitInfo}
            </p>
          </div>
          <button className="mt-4 flex w-full items-center justify-center rounded-full border border-[#1B7A43] px-6 py-3.5  text-[16px] font-semibold text-[#1B7A43] transition hover:bg-[#1B7A43] hover:text-white">
        Add to Cart

        
      </button>
        </div>
        
      </div>

      
      
    </div>
  );
};

export default ProductCard;
