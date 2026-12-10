import StarsIcon from "./StarsIcon";
import Image from "next/image";
import { ServiceCardProps } from "@/lib/types";

const ServiceCard = ({
  authorName,
  authorRole,
  avtar,
  description,
}: ServiceCardProps) => {
  return (
    <article className="flex h-[264px] w-[495px] min-w-0 flex-col justify-between rounded-[24px] bg-white px-5 pb-7 pt-8 shadow-[0px_10px_10px_0px_#0D1E3A08] sm:rounded-[30px] sm:px-8 sm:pt-10 xl:px-[60px] xl:pt-[54px]">
      <p className="line-clamp-4 pb-1 text-[16px] font-[400] text-gray">
        {description}
      </p>

      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="h-px min-w-0 flex-1 bg-[#204F81] opacity-10" />
          <div className="flex size-[65px] shrink-0 items-center justify-center rounded-full bg-white p-[10px] shadow-[0px_5px_60px_0px_#27477D2E]">
            {avtar && (
              <Image
                src={avtar}
                alt={authorName}
                width={45}
                height={45}
                className="size-full rounded-full object-cover"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-col">
            <h3 className="truncate text-xl font-medium text-[#204F81]">
              {authorName}
            </h3>
            <p className="truncate text-sm font-normal text-secondary">
              {authorRole}
            </p>
          </div>
          <span className="shrink-0">
            <StarsIcon />
          </span>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
