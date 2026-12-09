import React from 'react';
import ServiceCard from '../ui/ServiceCard';
import { EllipseOne, EllipseThree, EllipseTwo } from '../ui/Ellipse';
import img1 from '@/public/images/image 14.svg';
import img2 from '@/public/images/image 15.svg';
import Image from 'next/image';
import LeftArrow from '../icons/LeftArrow';
import RightArrow from '../icons/RightArrow';
import { client } from '@/sanity/lib/client';
import { SERVICE_QUERY } from '@/sanity/lib/queries';
import { ServiceCardProps } from '@/lib/types';

const ServicesSection = async () => {
  const serivices: ServiceCardProps[] = await client.fetch(SERVICE_QUERY);
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#DCEAC7] via-[#EBF1DB] to-[#F7D1A1] py-16 pl-6 md:pl-16 lg:pl-24 flex justify-center">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        

        <span className="absolute top-0  origin-top-left scale-[0.45] sm:scale-75 lg:scale-100">
          <EllipseOne />
        </span>
        <span className="absolute right-0 bottom-0 origin-bottom-right scale-[0.45] sm:scale-75 lg:scale-100">
          <EllipseTwo />
        </span>
        <span className="absolute top-[10px] left-20 origin-top-left scale-[0.45] sm:left-[25%] sm:scale-75 lg:left-[38%] lg:scale-100">
          <EllipseThree />
        </span>

        <div className="absolute left-0 top-1/2 w-[120px] -translate-y-1/2 sm:w-[180px] lg:w-[242px]">
          <Image src={img1} alt="" className="h-auto w-full" />
        </div>
        <div className="absolute right-0 top-1/2 w-[90px] -translate-y-1/2 sm:w-[120px] lg:w-[154px] lg:top-1">
          <Image src={img2} alt="" className="h-auto w-full" />
        </div>
      </div>

     
      <div className="relative z-10 flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-14">
      
        <div className="flex shrink-0 flex-col gap-5">
          <h2 className="max-w-[260px] text-[36px] font-bold leading-[1.2] text-[#053B34] md:text-[42px]">
            Hear From Our Patients
          </h2>
          <p className="max-w-[310px] text-[15px] font-normal leading-[1.6] text-[#2D3735]">
            Discover patient experiences that highlight our commitment to
            trusted care and professional guidance.
          </p>


          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#2D3735]/60 transition hover:bg-white/40"
            >
              <LeftArrow />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#2D3735]/60 transition hover:bg-white/40"
            >
              <RightArrow />
            </button>
          </div>
        </div>

        
        <div className="flex w-full gap-6 overflow-visible">
          {serivices.map((service)=>(
            <div key={service._id} className='shrink-0'>
                <ServiceCard
                authorName={service.authorName}
                authorRole={service.authorRole}
                avtar={service.avtar}
                description={service.desription} _id={''} desription={''}               />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
