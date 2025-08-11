import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div className="container mx-auto py-20 px-5 2xl:px-20 rounded-xl bg-primary-black text-white space-y-12">
      <div className="flex justify-between gap-10 items-start pb-12 border-b border-b-zinc-700 xl:flex-row flex-col">
        <span className="relative aspect-video h-20">
          <Image
            src="/LifetimeArt.svg"
            fill
            sizes="100%"
            objectFit="contain"
            alt="LifetimeArt"
          />
        </span>
        <div>
          <h6 className="text-2xl font-medium mb-4">Quick Links</h6>
          <div className="grid grid-cols-2 gap-8 text-zinc-300">
            <div className="flex flex-col gap-3">
              <a href="">About us</a>
              <a href="">Our work</a>
              <a href="">Services</a>
            </div>
            <div className="flex flex-col gap-3 text-zinc-300">
              <a href="">Testimonials</a>
              <a href="">FAQs</a>
              <a href="">Contact</a>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <span className="font-medium">
          © 2025 LifetimeArt. All rights reserved.
        </span>
      </div>
    </div>
  );
};

export default Footer;
