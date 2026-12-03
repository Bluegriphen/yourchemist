import React from 'react';
import Link from 'next/link';
import ArrowIcon from '../icons/ArrowIcon';

type PrimaryHeroCardProps = {
  badgeText: string;
  title: string;
  description: string;
  href?: React.ComponentProps<typeof Link>['href'];
  icon?: React.ReactNode;
  iconClassName?: string;
  className?: string;
};

const PrimaryHeroCard = ({
  badgeText,
  title,
  description,
  href = '#',
  icon,
  iconClassName = 'top-0 right-0', // Customize SVG placement per card
  className = '', // Customize width, height, or grid span
}: PrimaryHeroCardProps) => {
  return (
    <div
      className={`relative flex justify-between overflow-hidden bg-primary rounded-[20px] p-[24px] min-h-[210px] ${className}`}
    >
      {/* Left Content */}
      <div className="relative z-10 flex flex-col justify-between text-white w-full max-w-[340px] gap-[20px]">
        <div className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[8px]">
            <div>
              <span className="inline-block bg-main rounded-[100px] py-1 px-3 text-[12px] font-[500] text-white">
                {badgeText}
              </span>
            </div>
            <h2 className="text-white text-[24px] font-[600] leading-tight">
              {title}
            </h2>
          </div>

          <p className="font-[400] text-[15px] leading-relaxed text-light-gray">
            {description}
          </p>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-[16px] font-[600] text-white hover:underline w-fit"
        >
          Explore <span><ArrowIcon /></span>
        </Link>
      </div>

      {/* Custom SVG Placement */}
      {icon && (
        <div className={`absolute pointer-events-none ${iconClassName}`}>
          {icon}
        </div>
      )}
    </div>
  );
};

export default PrimaryHeroCard;
