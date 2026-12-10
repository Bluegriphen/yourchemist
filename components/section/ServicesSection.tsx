import { EllipseOne, EllipseThree, EllipseTwo } from "../ui/Ellipse";
import img1 from "@/public/images/image 14.svg";
import img2 from "@/public/images/image 15.svg";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { SERVICE_QUERY } from "@/sanity/lib/queries";
import { ServiceCardProps } from "@/lib/types";
import ServiceSlider from "../ui/ServiceSlider";

const ServicesSection = async () => {
  "use cache";
  const serivices: ServiceCardProps[] = await client.fetch(SERVICE_QUERY);
  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-gradient-to-r from-[#DCEAC7] via-[#EBF1DB] to-[#F7D1A1] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 xl:px-16">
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

      <div className="w-full max-w-[1440px] min-w-0">
        <ServiceSlider services={serivices} />
      </div>
    </section>
  );
};

export default ServicesSection;
