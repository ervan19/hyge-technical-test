"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Badge } from "@/components/Badge/Badge";
import { motion } from "motion/react";

import { ServicesList } from "./config";
import { AccordionItem } from "@/components/Accordion/Accordion";

const ServicesSection = () => {
  const MotionImage = motion(Image);

  const [accordion, setAccordion] = useState<number | null>(0);
  return (
    <section id="services" className="py-30 flex flex-col gap-24">
      <div className="container mx-auto px-5 space-y-24">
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
          className="space-y-4"
        >
          <div className="w-full md:w-6/12 mx-auto flex flex-col gap-2 items-center justify-center">
            <Badge label="Services" />
            <h2 className="text-5xl font-medium leading-14">What we do</h2>
          </div>
          <p className="text-center w-full md:w-5/12 mx-auto text-lg text-zinc-600">
            Find out which one of our services fit the needs of your project
          </p>
        </motion.div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center box-border">
          <div className="w-full h-[850px] min-h-96 aspect-square xl:aspect-[3/4] relative overflow-hidden rounded-xl grid place-items-center">
            <MotionImage
              initial={{
                opacity: 0,
                scale: 1.2,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{ duration: 0.4 }}
              src={
                accordion
                  ? ServicesList[accordion].img_url
                  : ServicesList[1].img_url
              }
              alt="Kitchen"
              fill
              className="object-cover origin-center rounded-xl"
              sizes="100vw"
            />
          </div>
          <div className="flex flex-col justify-center gap-5 w-full h-full">
            {ServicesList.map((item, idx) => (
              <AccordionItem
                key={idx}
                index={idx}
                activeAccordion={accordion}
                onClick={() =>
                  accordion === idx ? setAccordion(null) : setAccordion(idx)
                }
                {...item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
