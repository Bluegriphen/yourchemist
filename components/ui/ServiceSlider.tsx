'use client';

import React, { useRef } from 'react';
import Slider, { Settings } from 'react-slick';
import ServiceCard from './ServiceCard';
import LeftArrow from '../icons/LeftArrow';
import RightArrow from '../icons/RightArrow';
import { ServiceCardProps } from '@/lib/types';

interface ServicesSliderProps {
  services: ServiceCardProps[];
}

const ServicesSlider = ({ services }: ServicesSliderProps) => {
  const sliderRef = useRef<Slider | null>(null);

  const settings: Settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2.5,
    slidesToScroll: 1,
    arrows: false,
    adaptiveHeight: false,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="relative z-10 flex w-full flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-14">
      <div className="flex shrink-0 flex-col gap-5">
        <h2 className="max-w-[260px] text-[36px] font-bold leading-[1.2] text-[#053B34] md:text-[42px]">
          Hear From Our Patients
        </h2>
        <p className="max-w-[310px] text-[15px] font-normal leading-[1.6] text-[#2D3735]">
          Discover patient experiences that highlight our commitment to trusted
          care and professional guidance.
        </p>

        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => sliderRef.current?.slickPrev()}
            aria-label="Previous testimonial"
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#2D3735]/60 transition hover:bg-white/40 active:scale-95"
          >
            <LeftArrow />
          </button>
          <button
            type="button"
            onClick={() => sliderRef.current?.slickNext()}
            aria-label="Next testimonial"
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#2D3735]/60 transition hover:bg-white/40 active:scale-95"
          >
            <RightArrow />
          </button>
        </div>
      </div>

      <div className="h-[264px] w-full min-w-0 flex-1">
        <Slider
          ref={sliderRef}
          className="[&_.slick-list]:h-[264px]"
          {...settings}
        >
          {services.map((service) => (
            <div key={service._id} className="">
              <ServiceCard
                authorName={service.authorName}
                authorRole={service.authorRole}
                avtar={service.avtar}
                description={service.desription}
                _id={service._id}
                desription={service.desription}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ServicesSlider;
