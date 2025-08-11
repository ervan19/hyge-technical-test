"use client";
import React, { useState } from "react";
import { FAQList } from "./config";
import { motion } from "motion/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/Badge/Badge";
import { ButtonWithIcon } from "@/components/Button/Button";
import { AccordionItem } from "@/components/Accordion/Accordion";
import { useRouter } from "next/navigation";

const FAQsSection = () => {
  const router = useRouter();
  const [accordion, setAccordion] = useState(0);

  return (
    <section id="faqs" className="w-full py-30">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1  2xl:grid-cols-3 gap-20 w-full">
          <div className="col-span-1 flex flex-col gap-14 items-center 2xl:items-start w-full">
            <motion.div
              initial={{
                opacity: 0,
                y: -50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{ duration: 0.4 }}
              className="space-y-3"
            >
              <div className="flex flex-col gap-3 items-center 2xl:items-start">
                <Badge label="FAQs" />
                <h2 className="text-5xl font-medium leading-14 2xl:text-left text-center">
                  Answering Your Questions
                </h2>
              </div>
              <p className="2xl:text-left text-center w-full mx-auto text-lg text-zinc-600">
                Got more questions? Send us your enquiry below
              </p>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                y: 100,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <ButtonWithIcon
                rootClassName="bg-zinc-200"
                icon={<ArrowUpRightIcon size={16} />}
                onClick={() => router.push("#contact")}
              >
                Get in touch
              </ButtonWithIcon>
            </motion.div>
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
    </section>
  );
};

export default FAQsSection;
