import { Badge } from "@/components/Badge/Badge";
import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

import AboutImage1 from "./assets/about-1.jpg";
import AboutImage2 from "./assets/about-2.jpg";
import AboutImage3 from "./assets/about-3.jpg";
import AboutImage4 from "./assets/about-4.jpg";
import AboutImage5 from "./assets/about-5.jpg";
import { AboutStatistics } from "./config";

const AboutSection = () => {
  return (
    <div className=" py-30 flex flex-col gap-10">
      <div className="container mx-auto px-5 w-full h-full grid grid-cols-1 md:grid-cols-2 items-center gap-6">
        <div className="space-y-2">
          <Badge label="About us" />
          <h2 className="text-5xl font-medium leading-14 w-4/12">
            Home Improvement Specialists
          </h2>
        </div>
        <p className="text-lg text-zinc-600">
          Welcome to LifetimeArt , your trusted home improvement experts,
          dedicated to transforming homes with precision and care. With years of
          experience in building kitchens, bathrooms, garages, and more, we take
          pride in delivering top-quality craftsmanship and a seamless customer
          experience. Our mission is to bring your vision to life while ensuring
          clear communication and expert guidance at every step. Let’s create a
          home you’ll love!
        </p>
      </div>
      <div className="flex items-center py-6">
        <Marquee autoFill>
          {[
            AboutImage1,
            AboutImage2,
            AboutImage3,
            AboutImage4,
            AboutImage5,
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative aspect-[3/4] overflow-hidden w-96 mx-6"
            >
              <Image
                src={item}
                alt="About Image"
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
              />
            </div>
          ))}
        </Marquee>
      </div>
      <div className="container mx-auto py-20 px-5">
        <div className="grid 2xl:grid-cols-4 grid-cols-1 md:grid-cols-2 2xl:gap-30 gap-10">
          {AboutStatistics.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <span className="text-7xl">{item.value}</span>
              <h6 className="text-lg font-medium">{item.title}</h6>
              <p className="text-zinc-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
