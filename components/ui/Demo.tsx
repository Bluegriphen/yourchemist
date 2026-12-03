import React from 'react';
import Link from 'next/link';
import { ServiceItem } from '@/types/service';

interface ServiceCardProps extends Omit<ServiceItem, 'id'> {
  className?: string;
}

const ArrowRightIcon = () => (
  <svg
    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.33337 8H12.6667M12.6667 8L8.66671 4M12.6667 8L8.66671 12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ServiceCard: React.FC<ServiceCardProps> = ({
  badge,
  title,
  description,
  href,
  variant,
  colSpanClass = '',
  illustration,
  extraFooter,
  className = '',
}) => {
  const isGreen = variant === 'green';

  return (
    <Link
      href={href}
      className={`group relative overflow-hidden rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[225px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isGreen ? 'bg-[#74C415] text-white' : 'bg-[#4B5B6B] text-white'
      } ${colSpanClass} ${className}`}
    >
      {/* Decorative Background Graphic */}
      {illustration}

      {/* Card Body */}
      <div className="relative z-10 max-w-[68%] sm:max-w-[65%]">
        <span className="inline-block rounded-full bg-[#093D4E] px-3.5 py-1 text-xs font-medium tracking-wide text-white mb-4">
          {badge}
        </span>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2.5">
          {title}
        </h3>

        <p className="text-sm leading-relaxed text-white/90 font-normal">
          {description}
        </p>
      </div>

      {/* Card Footer */}
      <div className="relative z-10 mt-8 flex items-end justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
          Explore
          <ArrowRightIcon />
        </span>

        {extraFooter}
      </div>
    </Link>
  );
};