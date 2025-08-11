import Image from "next/image";
import React from "react";

const ListNavigation = [
  {
    name: "About",
    path: "/",
  },
  {
    name: "Services",
    path: "/",
  },
  {
    name: "Our Work",
    path: "/",
  },
  {
    name: "FAQs",
    path: "/",
  },
  {
    name: "Contact",
    path: "/",
  },
];

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 z-50  bg-gradient-to-b from-primary-black/80 to-primary-black/0 text-white w-full ">
      <div className="container mx-auto flex items-center justify-between py-4">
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
      </div>
    </header>
  );
};

export default Navbar;
