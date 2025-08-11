"use client";
import Image from "next/image";
import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { PlusIcon } from "@phosphor-icons/react";

const AccordionItem = ({
  index,
  title,
  icon,
  description,
  onClick,
  activeAccordion,
}: {
  index: number;
  title: string;
  icon?: string;
  description: string;
  onClick: () => void;
  activeAccordion: number | null;
}) => {
  return (
    <motion.button
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{ duration: 0.4, delay: 0.2 * index }}
      className="space-y-5 border-b border-b-zinc-300 text-left cursor-pointer w-full"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
    >
      <div className="flex justify-between items-center py-5">
        <div className="inline-flex gap-3 items-center">
          {icon ? <Image src={icon} alt="Svg" width={32} height={20} /> : null}
          <h5 className="text-lg font-medium">{title}</h5>
        </div>
        <span>
          <PlusIcon
            size={24}
            className={`transition-transform duration-300 ${
              activeAccordion === index ? "rotate-45" : ""
            }`}
          />
        </span>
      </div>

      <AnimatePresence>
        {activeAccordion === index && (
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out`}
          >
            <motion.p
              key={index} // forces re-mount when open
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="pb-5 text-zinc-600 leading-170"
            >
              {description}
            </motion.p>
          </div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export { AccordionItem };
