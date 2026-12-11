import ArrowRight from "@/components/icons/ArrowRight";
import Image from "next/image";
import Link from "next/link";
import { Treatment } from "@/lib/types";

interface TreatmentCardProps {
  data: Treatment;
}

export default function TreatmentCard({ data }: TreatmentCardProps) {
  return (
    <div className="relative w-full max-w-[425px] h-full max-h-[539px] aspect-425/539 overflow-hidden rounded-2xl bg-slate-900">
      
      {data.img && (
        <Image
          src={data.img}
          alt={data.title || "Treatment"}
          fill
          className="object-cover"
        />
      )}

      <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 rounded-[10px] bg-white p-5 shadow-md">
        <div className="flex flex-col gap-4">
          <h3 className="text-[20px] font-semibold text-main">
            {data.title}
          </h3>
          {data.links && data.links.length > 0 && (
            <ul className="flex flex-col gap-2">
              {data.links.map((item, index) => (
                <li key={item._key || item.slug?.current || index}>
                  <Link
                    href={item.href || (item.slug?.current ? `/treatments/${item.slug.current}` : "#")}
                    className="group flex items-center justify-between text-[14px] font-normal text-main transition-colors hover:text-[#7DC22B]"
                  >
                    <span>{item.label}</span>
                    <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">
                      <ArrowRight />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
