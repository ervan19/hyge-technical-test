"use client";
import React from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Badge } from "@/components/Badge/Badge";
import { TestimonialsList } from "./config";
import TestimonialsCard from "./components/TestimonialsCard";
import Marquee from "react-fast-marquee";

const TestimonialSection = () => {
  return (
    <section id="testimonials" className="py-30 flex flex-col gap-24">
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
            <Badge label="Testimonials" />
            <h2 className="text-5xl font-medium leading-14 text-center">
              Hear from our clients
            </h2>
          </div>
          <p className="text-center w-full md:w-5/12 mx-auto text-lg text-zinc-600">
            Hear from our happy clients about their experience working with
            Refit and the quality of our craftsmanship.
          </p>
        </motion.div>
      </div>

      <div className="relative lg:hidden">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          spaceBetween={0}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          // className="lg:hidden"
        >
          {TestimonialsList.map((item, idx) => (
            <SwiperSlide key={idx}>
              <TestimonialsCard key={idx} {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="space-y-10 lg:block hidden">
        <Marquee className="flex gap-3" autoFill speed={50}>
          {TestimonialsList.map((item, idx) => (
            <TestimonialsCard key={idx} highlight={idx % 2 === 0} {...item} />
          ))}
        </Marquee>

        <Marquee autoFill direction="right" speed={50}>
          {TestimonialsList.map((item, idx) => (
            <TestimonialsCard key={idx} highlight={idx % 2 === 0} {...item} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default TestimonialSection;
