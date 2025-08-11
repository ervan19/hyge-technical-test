"use client";
import { Badge } from "@/components/Badge/Badge";
import React from "react";
import WorkCard from "./components/WorkCard";
import { WorkList } from "./config";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

const OurWorks = () => {
  return (
    <section className="py-30 flex flex-col gap-24">
      <div className="container mx-auto px-5 space-y-24">
        <div className="space-y-4">
          <div className="w-full md:w-6/12 mx-auto flex flex-col gap-2 items-center justify-center">
            <Badge label="Our work" />
            <h2 className="text-5xl font-medium leading-14 text-center">
              Get inspired by our work
            </h2>
          </div>
          <p className="text-center w-full md:w-5/12 mx-auto text-lg text-zinc-600">
            See how we’ve transformed homes with our expert craftsmanship and
            attention to detail.
          </p>
        </div>
        <div className="relative lg:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1}
            loop
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            // className="lg:hidden"
          >
            {WorkList.map((item, idx) => (
              <SwiperSlide key={idx}>
                <WorkCard {...item} color={idx === 1 ? "black" : "gray"} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="space-y-10  flex-col  gap-6  lg:flex hidden">
          {WorkList.map((item, idx) => (
            <WorkCard
              key={idx}
              {...item}
              color={idx === 1 ? "black" : "gray"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWorks;
