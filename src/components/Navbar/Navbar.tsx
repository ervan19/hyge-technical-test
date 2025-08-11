"use client";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import React, { useState } from "react";
import { ListNavigation } from "./config";
import { AnimatePresence, motion } from "motion/react";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <motion.header
      initial={{
        opacity: 0,
        y: -100,
      }}
      animate={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          ease: "easeInOut",
        },
      }}
      className="fixed top-0 left-0 z-50  bg-gradient-to-b from-primary-black to-primary-black md:bg-gradient-to-b md:from-primary-black/80 md:to-primary-black/0 text-white w-full "
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-5 z-40">
        <span className="relative aspect-video h-20">
          <Image
            src="/LifetimeArt.svg"
            fill
            sizes="100%"
            objectFit="contain"
            alt="LifetimeArt"
          />
        </span>

        <nav>
          <button className="lg:hidden" onClick={() => setShowMenu(!showMenu)}>
            {showMenu ? <XIcon size={32} /> : <ListIcon size={32} />}
          </button>
          <ul className="hidden lg:inline-flex">
            {ListNavigation.map((item, idx) => (
              <li key={idx} className="nav-item">
                <a href={item.path}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <AnimatePresence>
          {showMenu ? (
            <ul className="flex flex-col gap-6 lg:hidden absolute top-full left-0 w-full h-screen p-10 bg-primary-black/70 backdrop-blur-md">
              {ListNavigation.map((item, idx) => (
                <motion.li
                  initial={{
                    opacity: 0,
                    x: -50,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.2 * idx,
                    ease: "easeInOut",
                  }}
                  key={idx}
                  className="nav-item text-2xl text-left "
                >
                  <a href={item.path}>{item.name}</a>
                </motion.li>
              ))}
            </ul>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
