"use client";

import React, { useState } from "react";
import MinusIcon from "../icons/MinusIcon";
import PlusIcon from "../icons/PlusIcon";
import { FaqItem } from "@/lib/types";

interface FaqAccordionProps {
  faqData: FaqItem[];
}

export default function FaqAccordion({ faqData }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {faqData.map((faq, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;

        return (
          <article
            key={faq._id || faq.question}
            className="overflow-hidden rounded-[5px]"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors sm:px-[21px] sm:py-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isOpen
                    ? "bg-primary text-white"
                    : "bg-[#F4F4F4] text-main hover:bg-[#ececec]"
                }`}
              >
                <span className="text-sm font-medium leading-6 sm:text-base">
                  {faq.question}
                </span>
                <span className="shrink-0" aria-hidden="true">
                  {isOpen ? <MinusIcon /> : <PlusIcon />}
                </span>
              </button>
            </h3>

            <div
              id={answerId}
              hidden={!isOpen}
              className="bg-[#F4F4F4] px-4 py-4 sm:px-[21px] sm:py-[18px]"
            >
              <p className="text-sm font-normal leading-6 text-gray sm:text-base">
                {faq.answer}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
