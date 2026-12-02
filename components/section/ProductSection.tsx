"use client";

import { useRef } from "react";
import Slider from "react-slick";
import LeftArrow from '../icons/LeftArrow'
import RightArrow from '../icons/RightArrow'
import ProductCard from '../product/ProductCard'
import { PRODUCTS } from '@/lib/data'
import type SliderType from "react-slick";
import type { Settings } from "react-slick";

const ProductSection = () => {
  const slideRef = useRef<SliderType>(null);

  const goPrev = () => slideRef.current?.slickPrev();
  const goNext = () => slideRef.current?.slickNext();

  const settings: Settings = {
    dots: true,
    arrows: false,
    infinite: PRODUCTS.length > 4,
    speed: 500,
    slidesToShow: Math.min(PRODUCTS.length, 4),
    slidesToScroll: 1,
    adaptiveHeight: true,
    dotsClass: "slick-dots custom-dots",
    customPaging: () => (
      <span className="block h-2 w-2 rounded-full bg-gray-300" />
    ),

    responsive: [
     {
        breakpoint: 1415,
        settings: {
          slidesToShow: Math.min(2, PRODUCTS.length),
          slidesToScroll: 1,
        },
      },
      
      {
        breakpoint: 980,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ]
  };
    if(!PRODUCTS?.length) return null;

  return (
    <section className="w-full flex justify-center px-4 py-14">
      <div className=" w-full max-w-[1318px] flex flex-col gap-[24px]">
        <div className='flex items-center justify-between'>
          <h2>From Everyday Relief to Ongoing Wellbeing, Discover Trusted Medicines & <span className="text-primary">Pharmacy Essentials</span></h2>
          <div className='flex gap-[16px]'>
            <button type="button" aria-label="Previous product" onClick={goPrev}>
              <LeftArrow />
            </button>
            <button type="button" aria-label="Next product" onClick={goNext}>
              <RightArrow />
            </button>
          </div>
        </div>
        <Slider ref={slideRef} {...settings}>
          {PRODUCTS.map((product) => (  
            <div key={product.id} className="product-slide">
              <ProductCard product={product} />
            </div>
          ))}
        </Slider>

      </div>
    </section>
  )
}

export default ProductSection
