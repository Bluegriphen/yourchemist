import Image from "next/image";
import HeroImg from "../../public/images/hero-family.png";
import  { WhiteLine } from "../icons/VectorIcon";

export function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[1150px] overflow-hidden bg-white select-none"
      aria-hidden="true"
    >
      {/* Base photograph */}
      <div className="relative h-full w-full">
        <div className="relative top-[107px] h-[760px] w-full">
          <Image
            src={HeroImg}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Corner decorative vector arcs */}
        <WhiteLine className="absolute right-[-60px] top-[-180px] z-[5] rotate-[180deg] pointer-events-none" />
        <WhiteLine className="absolute left-[-60px] top-[-203px] z-[5] rotate-[57deg] pointer-events-none" />

        {/* Lime-green ambient glow blobs (#B2D236) */}
<div className="absolute top-[122px] left-[497px] h-[725px] w-[228px] rotate-[77deg] rounded-full bg-[#B2D236] opacity-75 blur-[250px] will-change-transform" />
        <div className="absolute top-[10%] right-[0%] h-[600px] w-[330px] -rotate-[77deg] rounded-full bg-[#B2D236] opacity-75 blur-[250px] will-change-transform" />
        <div className="absolute top-[-12%] left-[10%] h-[725px] w-[330px] -rotate-[77deg] rounded-full bg-[#B2D236] opacity-75 blur-[250px] will-change-transform" />
      </div>

      {/* Top and bottom white fade overlays */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.04) 47.26%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, rgba(255, 255, 255, 0) 78%, #FFFFFF 100%)',
        }}
      />
      {/* Warm amber top corner highlights (#FAAE43) */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-[-117px] right-0 h-[362px] w-[360px] -rotate-[77deg] rounded-full bg-[#FAAE43] opacity-75 blur-[250px] will-change-transform" />
        <div className="absolute top-[-117px] left-0 h-[362px] w-[360px] -rotate-[77deg] rounded-full bg-[#FAAE43] opacity-75 blur-[250px] will-change-transform" />
      </div>

      {/* Fade the full background composition into the white page below. */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-[320px] bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
