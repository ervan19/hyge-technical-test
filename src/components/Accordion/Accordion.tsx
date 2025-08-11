"use client";
import { PlusIcon } from "@phosphor-icons/react";
import Image from "next/image";
import React from "react";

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
  activeAccordion: number;
}) => {
  return (
    <button
      className="space-y-5 border-b border-b-zinc-300 text-left cursor-pointer w-full"
      onClick={onClick}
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

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          activeAccordion === index
            ? "max-h-40 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <p className="pb-5 text-zinc-600 leading-170">{description}</p>
      </div>
    </button>
  );
};

export { AccordionItem };
