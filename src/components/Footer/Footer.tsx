"use client";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <div className="container mx-auto py-20 px-5 2xl:px-20 rounded-xl bg-primary-black text-white space-y-12">
      <div className="flex justify-between gap-10 items-start pb-12 border-b border-b-zinc-700 xl:flex-row flex-col">
        <motion.span
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          transition={{ duration: 0.4 }}
          className="relative aspect-video h-20"
        >
          <Image
            src="/LifetimeArt.svg"
            fill
            sizes="100%"
            objectFit="contain"
            alt="LifetimeArt"
          />
        </motion.span>
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          transition={{ duration: 0.4 }}
        >
          <h6 className="text-2xl font-medium mb-4">Quick Links</h6>
          <div className="grid grid-cols-2 gap-8 text-zinc-300">
            <div className="flex flex-col gap-3">
              <a href="#about">About us</a>
              <a href="#our-works">Our work</a>
              <a href="#services">Services</a>
            </div>
            <div className="flex flex-col gap-3 text-zinc-300">
              <a href="#testimonials">Testimonials</a>
              <a href="#faqs">FAQs</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </motion.div>
      </div>
      <motion.div
        initial={{
          opacity: 0,
          x: -100,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        transition={{ duration: 0.4 }}
        className="w-full"
      >
        <span className="font-medium">
          © 2025 LifetimeArt. All rights reserved.
        </span>
      </motion.div>
    </div>
  );
};

export default Footer;
