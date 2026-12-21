import React from "react";
import Image from "next/image";
import photoOne from "../../public/images/Providing NHS Services RGB BLUE 2.svg";
import AppRating from "../icons/AppRating";
import PlayStore from "../icons/PlayStore";
import AppStore from "../icons/AppStore";
import Phone from "../../public/images/PhoneImage.svg";

const MobileAppBanner = () => {
  return (
    <section className="relative flex w-full justify-center overflow-hidden mt-[80px]  ">
      <div className="relative z-10 grid w-full   mx-auto items-center gap-10 px-10  bg-[#4A5C6D] rounded-[16px]  lg:grid-cols-2 max-w-[1440px]">
        {/* Left content */}
        <div className="py-10 md:py-14 lg:py-15">
         <div className="flex flex-col gap-[36px]  ">
           <div className="flex gap-[20px]">
            <Image src={photoOne} alt="NHS services" />
            <AppRating />
          </div>

          {/* desc */}
          <p className="text-white font-acumin font-[600] text-[24px] md:text-[32px]">
            Join 50,000+ Happy Patients Who Order Their Prescriptions Anytime
            With Our Mobile App
          </p>

          <div className="flex gap-4">
            <PlayStore />
            <AppStore />
          </div>
         </div>
        </div>

        {/* Right section */}
        <div className="flex justify-center self-end h-[90%] absolute right-18">
  <Image
    src={Phone}
    alt="phone"
    className="block h-auto object-cover"
  />
</div>
        <div className="absolute top-0 right-0 pointer-events-none">
          <svg
            width="350"
            height="300"
            viewBox="0 0 350 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity="0.2"
              d="M308.804 170.744C327.208 154.697 353.911 166.236 354.228 166.534L356.626 167.609L355.629 169.918C350.823 179.864 343.979 186.119 334.773 188.678C318.785 193.123 302.663 184.157 302.024 183.851L299.63 182.484L300.787 180.325C303.095 176.297 305.714 173.151 308.482 170.737L308.804 170.744ZM349.192 170.063C346.151 168.973 340.54 167.533 334.108 167.387C322.529 167.122 313.62 171.437 307.541 180.479C312.337 182.629 323.064 186.225 333.076 183.539C339.859 181.654 345.071 177.109 349.192 170.063Z"
              fill="white"
            />
            <path
              d="M289.505 167.991C288.261 171.302 286.341 174.624 283.551 178.03L282.059 179.769L280.12 178.226C279.457 177.758 265.276 166.353 263.554 150.828C262.529 141.937 265.781 133.726 273.258 126.334L274.842 124.799L276.729 126.48C277.015 126.612 297.588 146.472 289.505 167.991ZM281.127 172.864C287.33 164.397 288.253 154.788 283.549 144.521C280.994 138.809 277.44 134.416 275.332 131.986C270.114 137.832 267.874 144.243 268.571 150.878C269.662 160.933 277.549 169.431 281.127 172.864Z"
              fill="white"
              fillOpacity="0.2"
            />
            <path
              opacity="0.5"
              d="M143.681 270.95C246.602 241.33 343.858 143.58 329.242 102.949C319.046 74.6057 287.155 76.9996 239.199 91.9259C318.253 50.7093 380.462 -20.1957 368.566 -53.264C356.99 -85.4432 317.45 -78.0026 258.184 -57.584L284.505 -170.632"
              strokeWidth="2"
              stroke="white"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default MobileAppBanner;






