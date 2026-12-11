import Image from "next/image";
import HeroImg from "../../public/images/hero-family.png";
import { WhiteLine } from "../icons/VectorIcon";

export function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0  z-0 h-[1150px] overflow-hidden bg-white select-none"
      aria-hidden="true"
    >
      <div className="relative h-full w-full">
        <div className="relative top-[120px] w-full">
          <Image
            src={HeroImg}
            alt=""
            priority
            className="w-full h-auto object-contain"
          />
        </div>

        <WhiteLine className="pointer-events-none absolute right-[-60px] top-[-180px] z-[5] rotate-[180deg]" />
        <WhiteLine className="pointer-events-none absolute left-[-60px] top-[-203px] z-[5] rotate-[57deg]" />

        <div className="absolute left-[497px] top-[122px] h-[725px] w-[228px] rotate-[77deg] rounded-full bg-[#B2D236] opacity-75 blur-[250px] will-change-transform" />
        <div className="absolute top-[10%] right-[0%] h-[600px] w-[330px] -rotate-[77deg] rounded-full bg-[#B2D236] opacity-75 blur-[250px] will-change-transform" />
        <div className="absolute top-[-12%] left-[10%] h-[725px] w-[330px] -rotate-[77deg] rounded-full bg-[#B2D236] opacity-75 blur-[250px] will-change-transform" />
      </div>

    
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[360px]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.18) 48%, rgba(255, 255, 255, 0) 100%)",
        }}
      />

      

      <div className="absolute inset-0 z-20">
        <div className="absolute top-[-117px] right-0 h-[362px] w-[360px] -rotate-[77deg] rounded-full bg-[#FAAE43] opacity-75 blur-[250px] will-change-transform" />
        <div className="absolute top-[-117px] left-0 h-[362px] w-[360px] -rotate-[77deg] rounded-full bg-[#FAAE43] opacity-75 blur-[250px] will-change-transform" />
      </div>

     
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[430px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.22) 28%, rgba(255, 255, 255, 0.78) 68%, #FFFFFF 100%)",
        }}
      />
    </div>
  );
}
