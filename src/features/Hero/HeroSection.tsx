"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { Badge } from "@/components/Badge/Badge";
import { motion, useScroll, useTransform } from "motion/react";
import { ButtonWithIcon } from "@/components/Button/Button";
import { ArrowUpRightIcon, StarIcon } from "@phosphor-icons/react";
import { splitText } from "@/utils";

const HeroSection = () => {
  const ref = useRef(null);
  const MotionButtonIcon = motion(ButtonWithIcon);
  const MotionImage = motion(Image);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 2], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      className="bg-primary-black text-white py-10 pt-32 2xl:pt-8 w-full"
    >
      <div className="container mx-auto relative w-full aspect-video px-5  2xl:max-h-max grid 2xl:grid-cols-2">
        <div className="w-full z-10 flex flex-col lg:h-full h-full 2xl:justify-center justify-end  gap-8 py-10 px-5 2xl:bg-transparent bg-black/70">
          <motion.div
            initial={{
              opacity: 0,
              y: -50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="flex flex-col 2xl:justify-center justify-end  gap-6"
          >
            <Badge label="Available for work" withSlighty />
            <div className="flex items-center flex-wrap gap-3">
              {splitText(
                "Your trusted partner for quality home improvement"
              )?.map((item, idx) => (
                <motion.h1
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.1, // delay each word
                  }}
                  className="lg:text-6xl text-[40px] leading-120 flex items-center capitalize"
                >
                  {item}
                </motion.h1>
              ))}
            </div>

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{ duration: 0.4, delay: 1 }}
              className="text-lg leading-170 text-zinc-300"
            >
              LifetimeArt delivers expert home improvements, <br /> creating
              beautiful and functional spaces with <br /> quality craftsmanship.
            </motion.p>
          </motion.div>
          <MotionButtonIcon
            initial={{
              y: 50,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{ duration: 0.4, delay: 1.2, ease: "easeInOut" }}
            icon={<ArrowUpRightIcon size={16} />}
          >
            Work with us
          </MotionButtonIcon>
        </div>
        <div className="absolute 2xl:static top-0 left-0 right-0 w-full h-full -z-0 flex px-5">
          <div className="w-full h-full relative">
            <div className="relative w-full h-full rounded-2xl overflow-hidden -z-0">
              <MotionImage
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{ duration: 0.4 }}
                style={{ y }}
                src="/images/Hero-Image.jpg"
                alt="Hero-Image"
                fill
                className="object-cover object-center"
              />
            </div>
            <motion.div
              initial={{
                opacity: 0,
                y: 50,
                x: 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
                x: 0,
              }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="p-6 absolute bottom-6 right-6 z-10 bg-primary-black/20 backdrop-blur-sm rounded-lg aspect-square h-48 2xl:block hidden"
            >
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
