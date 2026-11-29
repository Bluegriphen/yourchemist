import React from "react";
import StarsIcon from "./StarsIcon";
import Image from "next/image";
import photoOne from "@/public/images/image copy.png";
const ServiceCard = () => {
  return (
    <article className="w-full max-w-[495px] rounded-[30px] bg-white px-6 pb-8 pt-10 shadow-[0px_10px_10px_0px_#0D1E3A08] sm:px-10 sm:pt-[54px] lg:px-[60px]">
      <p className="pb-1 text-base font-normal text-gray">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et
      </p>
      <div className="flex items-center justify-between gap-4">
        <div className="h-px min-w-0 flex-1 bg-[#204F81] opacity-10" />
        <div className="flex size-[65px] shrink-0 items-center justify-center rounded-full bg-white p-[10px] shadow-[0px_5px_60px_0px_#27477D2E]">
          <Image
            src={photoOne}
            alt="Peter Parker"
            width={45}
            height={45}
            className="size-full rounded-full object-cover"
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <h3 className="text-xl font-medium text-[#204F81]">Peter Parker</h3>
          <p className="text-sm font-normal text-secondary">
            HR, Tech Master Ltd.
          </p>
        </div>
        <span className="shrink-0">
          <StarsIcon />
        </span>
      </div>
    </article>
  );
};

export default ServiceCard;
