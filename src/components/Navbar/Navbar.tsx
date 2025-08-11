"use client";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import React, { useState } from "react";
import { ListNavigation } from "./config";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <header className="fixed top-0 left-0 z-50  bg-primary-black lg:bg-gradient-to-b from-primary-black/80 to-primary-black/0 text-white w-full ">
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
              <li
                key={idx}
                className="py-2 px-4 font-medium text-base xl:text-[18px]"
              >
                <a href="">{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        {showMenu ? (
          <ul className="flex flex-col gap-6 lg:hidden absolute top-full left-0 w-full h-screen p-10 bg-primary-black/70 backdrop-blur-md">
            {ListNavigation.map((item, idx) => (
              <li key={idx} className="py-2 px-4 font-medium text-2xl ">
                <a href="">{item.name}</a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </header>
  );
};

export default Navbar;
