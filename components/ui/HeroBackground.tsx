import Image from "next/image";
import HeroImg from "../../public/images/hero-family.png";
import VectorIcon from "../icons/VectorIcon";

export function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1239px] overflow-hidden bg-white select-none"
      aria-hidden="true"
    >
      {/* 1. Background Image, Vectors & Green Blur Accents */}
      <div className="relative h-full w-full">
        <Image
          src={HeroImg}
          alt="Hero background"
          width={2000}
          height={2000}
          priority
          className="absolute top-[107px] h-auto w-full object-cover"
        />

        {/* Two Vectors placed right after the BG Image */}
        <span className="absolute top-[-180px] right-[-60px] z-[5] rotate-[180deg]">
          <VectorIcon />
        </span>
        <span className="absolute top-[-203px] left-[-60px] z-[5] rotate-[57deg]">
          <VectorIcon />
        </span>

        {/* Green Blur Ellipses */}
        <div className="absolute top-[122px] left-[497px] h-[725px] w-[228px] rotate-[77deg] bg-[#B2D236] opacity-80 blur-[250px]" />
        <div className="absolute top-[10%] right-[0%] h-[600px] w-[330px] -rotate-[77deg] bg-[#B2D236] opacity-80 blur-[250px]" />
        <div className="absolute top-[-12%] left-[10%] h-[725px] w-[330px] -rotate-[77deg] bg-[#B2D236] opacity-80 blur-[250px]" />
      </div>

      {/* 2. Dual White Fade Gradient Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.0342656) 47.26%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, rgba(255, 255, 255, 0) 80.23%, #FFFFFF 100%)",
        }}
      />

      {/* 3. Top Warm Orange Blur Ellipses */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-[-117px] right-0 h-[362px] w-[360px] -rotate-[77deg] bg-[#FAAE43] opacity-80 blur-[250px]" />
        <div className="absolute top-[-117px] left-0 h-[362px] w-[360px] -rotate-[77deg] bg-[#FAAE43] opacity-80 blur-[250px]" />
      </div>
    </div>
  );
}