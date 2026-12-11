"use client";

import { useRef } from "react";
import Slider from "react-slick";
import LeftArrow from "../icons/LeftArrow";
import RightArrow from "../icons/RightArrow";
import TreatmentCard from "../home/treatment/TreatmentCard";
import PlayStore from "../icons/PlayStore";
import AppStore from "../icons/AppStore";

import Image from "next/image";
import photo from "../../public/images/iPhone 12 Pro.svg";
import PhoneIcon from "../icons/PhoneIcon";
import LogoIcon from "../../public/Logo.svg";
import { Treatment } from "@/lib/types";

interface TreatmentsSectionProps {
  treatments: Treatment[];
}

const TreatmentsSection = ({ treatments = [] }: TreatmentsSectionProps) => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    arrows: false,
    infinite: treatments.length > 2,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="w-full flex justify-center items-center mt-[100px]">
      <div className="container-page flex flex-col gap-6 w-full max-w-[1320px]">
        <div className="flex justify-between items-center">
          <h2 className="font-[600] text-[40px] w-[872px]">
            Looking for Better Health? Browse Our{" "}
            <span className="text-primary">Treatments</span> or Refill Your{" "}
            <span className="text-primary">Prescriptions </span> Today
          </h2>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              aria-label="Previous treatments"
              onClick={() => sliderRef.current?.slickPrev()}
              className="h-11 w-11 flex items-center justify-center cursor-pointer"
            >
              <LeftArrow />
            </button>
            <button
              type="button"
              aria-label="Next treatments"
              onClick={() => sliderRef.current?.slickNext()}
              className="h-11 w-11 flex items-center justify-center cursor-pointer"
            >
              <RightArrow />
            </button>
          </div>
        </div>

        {/* treatment card */}
        <div className="grid gap-6 lg:grid-cols-3 items-stretch">
          <div className="lg:col-span-2 min-w-0">
            {treatments.length > 0 ? (
              <Slider
                ref={sliderRef}
                {...settings}
                className="treatment-slider"
              >
                {treatments.map((item) => (
                  <div key={item._id} className="px-3">
                    <TreatmentCard data={item} />
                  </div>
                ))}
              </Slider>
            ) : (
              <div className="flex min-h-[539px] items-center justify-center rounded-[20px] bg-bg-soft px-6 text-center">
                <p className="text-gray">
                  Treatments will appear here soon.
                </p>
              </div>
            )}
          </div>

          {/* mobile card */}
          <div className="w-full max-w-[425px] h-[539px] relative overflow-hidden bg-[linear-gradient(297.6deg,rgba(178,210,54,0.13)_17.17%,rgba(255,255,255,0.13)_82.83%),linear-gradient(0deg,#FFFFFF,#FFFFFF)] rounded-[20px]">
            <div>
              <h3 className="text-dark-gray font-[600] text-[32px]">
                Order your prescriptions anytime using our mobile app.
              </h3>
              <p className="text-gray font-[400] text-[16px]">
                Upload your prescription, track your order, and get medicines
                delivered to your door.
              </p>
              <div className="flex gap-4">
                <PlayStore />
                <AppStore />
              </div>

              <div className="bg-primary h-[290px] w-[290px] rounded-[50%] absolute right-3 -bottom-25"></div>
              <div className="absolute bottom-0 right-13">
                <Image src={photo} alt="iPhone 12 Pro" />
              </div>
              <span className="absolute bottom-0 right-14">
                <PhoneIcon />
              </span>
              <div className="absolute bottom-12 right-20">
                <Image src={LogoIcon} alt="Logo" width={150} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <button className="bg-primary py-4 px-6 flex items-center gap-2.5 rounded-[100px]">
            <span className="font-semibold font-agenda text-[16px] text-white text-center">
              Order Prescription
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TreatmentsSection;
