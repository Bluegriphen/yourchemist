import React from "react";

interface HorizontalBarProps {
  publishedAt: string;
}
const HorizontalBar = ({ publishedAt }: HorizontalBarProps) => {
  const dateObject = new Date(publishedAt);
  const day = dateObject.getDate();
  const month = dateObject.toLocaleString("default", { month: "short" });
  const year = dateObject.getFullYear();
  return (
    <div className="max-w-[60px] max-h-[98.38px] w-full h-full pt-[14px] pr-[5px] pb-[15.78px] pl-[5px] border-t-2 rounded-b-[10px] flex flex-col items-center justify-center -space-y-[0.4px] border-primary bg-white">
      <span className="text-main font-[700] text-[24px] text-center">
        {day}
      </span>
      <span className="text-main text-center text-[14px] leading-[18.2px] font-normal">
        {month} {year}
      </span>
    </div>
  );
};

export default HorizontalBar;
