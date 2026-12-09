import React from "react";
import { cacheLife } from "next/cache";
import { FaqItem } from "@/lib/types";
import { FAQ_QUERY } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/client";
import FaqAccordion from "../ui/FAQAccordion";

const FAQsSection = async () => {
  "use cache";
  cacheLife("hours");

  const faqData: FaqItem[] = await client.fetch(FAQ_QUERY);

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="container-page mx-auto">
        <div className="mx-auto w-full max-w-[1147px]">
          <h2 className="mb-7 text-center text-[28px] leading-tight sm:mb-10 sm:text-[36px] lg:text-[40px]">
            Got Questions?  We’ve Got Answers
          </h2>

          <FaqAccordion faqData={faqData} />
        </div>
      </div>
    </section>
  );
};

export default FAQsSection;
