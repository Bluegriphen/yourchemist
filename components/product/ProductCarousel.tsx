'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import type { Product } from '@/lib/types'
import ProductCard from '../product/ProductCard'
import LeftArrow from '../icons/LeftArrow'
import RightArrow from '../icons/RightArrow'

interface ProductCarouselProps {
  products: Product[]
}

const ProductCarousel = ({ products }: ProductCarouselProps) => {
  const sliderRef = useRef<Slider | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  const settings = {
    dots: false, 
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    // Keep the carousel usable with touch swipes and mouse dragging, including
    // when the user starts the gesture over a product card.
    swipe: true,
    touchMove: true,
    draggable: true,
    swipeToSlide: true,
    touchThreshold: 8,
    beforeChange: (_oldIndex: number, newIndex: number) => {
      setCurrentSlide(newIndex)
    },
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  }

  const totalDots = 5
  const activeDotPosition = 2 

  const handleDotClick = (dotIndex: number) => {
    if (!products.length) return
    const offset = dotIndex - activeDotPosition
    const targetSlide =
      (currentSlide + offset + products.length) % products.length
    sliderRef.current?.slickGoTo(targetSlide)
  }

  return (
    <div className="flex w-full flex-col gap-8">

      <div className="flex flex-col justify-between max-w-[1318px] w-full gap-4 md:flex-row md:items-center">
        <h2 className="w-[75%] text-[40px] font-bold leading-snug ">
          From Everyday Relief to Ongoing Wellbeing, Discover Trusted Medicines
          &amp; <span className="text-primary">Pharmacy Essentials</span>
        </h2>

        <div className="flex items-center gap-4 self-end md:self-auto">
          
          <button
            type="button"
            onClick={() => sliderRef.current?.slickPrev()}
            aria-label="Next products"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-500/50 transition hover:border-primary hover:bg-primary/10"
          >
            
            <RightArrow />
           
          </button>
          <button
            type="button"
            
            onClick={() => sliderRef.current?.slickNext()}
            aria-label="Previous products"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-500/50 transition hover:border-primary hover:bg-primary/10"
          >
             <LeftArrow />
          </button>
        </div>
      </div>

      <div className="-mx-3">
        <Slider ref={sliderRef} {...settings}>
          {products.map((product) => (
            <div key={product.id} className="px-3">
              <ProductCard product={product} />
            </div>
          ))}
        </Slider>
      </div>

      <div className="mt-2 flex items-center justify-center gap-2">
        {Array.from({ length: totalDots }).map((_, index) => {
          const isCenterPill = index === activeDotPosition

          return (
            <button
              key={index}
              type="button"
              onClick={() => handleDotClick(index)}
              aria-label={`Slide navigation ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isCenterPill
                  ? 'w-7 bg-primary'
                  : 'w-2.5 bg-[#D9D9D9] hover:bg-gray-400'
              }`}
            />
          )
        })}
      </div>

      <div className="flex justify-center">
        <Link
          href="/products"
          className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Shop Pharmacy Essentials
        </Link>
      </div>
    </div>
  )
}

export default ProductCarousel
