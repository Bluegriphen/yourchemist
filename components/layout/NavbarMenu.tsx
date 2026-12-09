/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ArrowIcon from "../icons/ArrowIcon";
import { MenuTabKey } from "@/lib/types";
import { MENU_DATA } from "@/lib/data";

interface NavbarMenuProps {
  activeTab?: MenuTabKey;
}

const NavbarMenu: React.FC<NavbarMenuProps> = ({ activeTab = "nhs" }) => {
  const currentMenu = MENU_DATA[activeTab];

  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number>(
    currentMenu.defaultCategoryIndex ?? 0,
  );
  const [activeConditionIdx, setActiveConditionIdx] = useState<number>(0);

  useEffect(() => {
    setActiveCategoryIdx(currentMenu.defaultCategoryIndex ?? 0);
    setActiveConditionIdx(0);
  }, [activeTab, currentMenu.defaultCategoryIndex]);

  const selectedCategory =
    currentMenu.categories[activeCategoryIdx] || currentMenu.categories[0];
  const selectedCondition =
    selectedCategory?.conditions[activeConditionIdx] ||
    selectedCategory?.conditions[0];

  const handleCategorySelect = (index: number) => {
    setActiveCategoryIdx(index);
    setActiveConditionIdx(0);
  };

  return (
    <div className="w-full flex justify-center">
      <div className="bg-white w-full max-w-[1166px] rounded-[8px] border border-[#ECECEC] flex gap-[20px] py-[20px] px-[24px] shadow-[0px_50px_24.6px_-32px_#0000001A]">
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex flex-col gap-[6px]">
            {currentMenu.categories.map((category, index) => {
              const isActive = index === activeCategoryIdx;
              return (
                <button
                  key={category.id}
                  type="button"
                  onMouseEnter={() => handleCategorySelect(index)}
                  onClick={() => handleCategorySelect(index)}
                  className={`w-full text-left rounded-[6px] px-[16px] py-[14px] flex items-center justify-between font-[400] text-[16px] text-[#0B333C] transition ${
                    isActive
                      ? "border-[0.5px] border-[#4A5C6D] bg-white"
                      : "border-[0.5px] border-transparent hover:bg-gray-50"
                  }`}
                >
                  <span>{category.title}</span>
                  {isActive && (
                    <span className="text-[#4A5C6D]">
                      <ArrowIcon />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="px-[16px] py-[8px]">
            <Link
              href={currentMenu.viewAllLink}
              className="inline-flex items-center gap-[8px] font-[400] text-[14px] text-[#7CB530] hover:underline"
            >
              <span>View all conditions</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="w-[1px] bg-[#DFDFDF] self-stretch" />

        <div className="flex-1 flex flex-col gap-[6px]">
          {selectedCategory?.conditions.map((condition, index) => {
            const isConditionActive = index === activeConditionIdx;
            return (
              <Link
                key={condition.id}
                href={condition.link}
                onMouseEnter={() => setActiveConditionIdx(index)}
                className={`p-[16px] rounded-[4px] flex flex-col gap-[8px] transition ${
                  isConditionActive
                    ? "bg-[#FAFAFA] border-[0.5px] border-[#4A5C6D]"
                    : "border-[0.5px] border-transparent hover:bg-[#FAFAFA]"
                }`}
              >
                <p className="text-[#0B333C] text-[16px] font-[400] leading-tight">
                  {condition.title}
                </p>

                <p className="text-[#6B7280] text-[14px] font-[400] leading-snug">
                  {condition.description}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="w-[1px] bg-[#DFDFDF] self-stretch" />

        <div className="flex-1 flex flex-col justify-between">
          <div className="w-full rounded-[4px] overflow-hidden">
            {selectedCondition?.image && (
              <Image
                src={selectedCondition.image}
                alt={selectedCondition.title}
                className="w-full h-auto object-cover"
              />
            )}
          </div>

          <div className="flex justify-center pt-[16px] pb-[4px]">
            <Link
              href={selectedCondition?.link || "#"}
              className="text-[#7CB530] font-[400] text-[14px] hover:underline"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarMenu;
