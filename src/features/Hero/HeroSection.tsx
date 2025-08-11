"use client";
import { Badge } from "@/components/Badge/Badge";
import { ButtonWithIcon } from "@/components/Button/Button";
import { ArrowUpRightIcon, StarIcon } from "@phosphor-icons/react";
import Image from "next/image";
import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-primary-black text-white py-10 pt-32 2xl:pt-8 w-full">
      <div className="container mx-auto relative w-full aspect-video 2xl:max-h-max grid 2xl:grid-cols-2">
        <div className="w-full z-10 flex flex-col lg:h-full h-full 2xl:justify-center justify-end  gap-8 py-10 px-5 2xl:bg-transparent bg-black/70">
          <div className="flex flex-col 2xl:justify-center justify-end  gap-6">
            <Badge label="Available for work" withSlighty />
            <h1 className="text-6xl leading-120">
              Your trusted partner for quality home improvement
            </h1>
            <p className="text-lg leading-170 text-zinc-300">
              LifetimeArt delivers expert home improvements, <br /> creating
              beautiful and functional spaces with <br /> quality craftsmanship.
            </p>
          </div>
          <ButtonWithIcon icon={<ArrowUpRightIcon size={16} />}>
            Work with us
          </ButtonWithIcon>
        </div>
        <div className="absolute 2xl:static top-0 left-0 right-0 w-full h-full -z-0 flex">
          <div className="w-full h-full relative">
            <div className="p-6 absolute bottom-6 right-6 z-10 bg-primary-black/20 backdrop-blur-sm rounded-lg aspect-square h-48 2xl:block hidden">
              <div className="flex items-center gap-3 text-white pb-2">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <StarIcon key={idx} size={20} weight="fill" />
                ))}
              </div>
              <p className="text-sm">
                &apos;LifetimeArt has been a game-br changer for my home. Their
                ability to blend functionality with exquisite design is
                unparalleled.&apos;
              </p>
            </div>
            <div className="relative w-full h-full rounded-2xl overflow-hidden -z-0">
              <Image
                src="/images/Hero-Image.jpg"
                alt="Hero-Image"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
