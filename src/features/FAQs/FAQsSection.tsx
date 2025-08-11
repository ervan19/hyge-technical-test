"use client";
import { Badge } from "@/components/Badge/Badge";
import { ButtonWithIcon } from "@/components/Button/Button";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import React, { useState } from "react";
import { FAQList } from "./config";
import { AccordionItem } from "@/components/Accordion/Accordion";

const FAQsSection = () => {
  const [accordion, setAccordion] = useState(0);

  return (
    <div className="w-full py-30">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1  2xl:grid-cols-3 gap-20 w-full">
          <div className="col-span-1 flex flex-col gap-14 items-center 2xl:items-start w-full">
            <div className="space-y-3">
              <div className="flex flex-col gap-3 items-center 2xl:items-start">
                <Badge label="FAQs" />
                <h2 className="text-5xl font-medium leading-14 2xl:text-left text-center">
                  Answering Your Questions
                </h2>
              </div>
              <p className="2xl:text-left text-center w-full mx-auto text-lg text-zinc-600">
                Got more questions? Send us your enquiry below
              </p>
            </div>
            <ButtonWithIcon
              rootClassName="bg-zinc-200"
              icon={<ArrowUpRightIcon size={16} />}
            >
              Get in touch
            </ButtonWithIcon>
          </div>
          <div className="xl:col-span-2 space-x-6">
            {FAQList.map((item, idx) => (
              <AccordionItem
                key={idx}
                index={idx}
                activeAccordion={accordion}
                onClick={() => setAccordion(idx)}
                {...item}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQsSection;
