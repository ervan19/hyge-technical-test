import Image, { StaticImageData } from "next/image";
import React from "react";
import { motion } from "motion/react";
import { Badge } from "@/components/Badge/Badge";
import { cn } from "@/utils";
import { QuotesIcon } from "@phosphor-icons/react";

interface WorkCardProps {
  img_url: StaticImageData;
  title: string;
  description: string;
  quotes: string;
  avatar: StaticImageData;
  name: string;
  category: string[];
  color?: "black" | "gray";
}

const WorkCard = ({
  img_url,
  title,
  description,
  quotes,
  avatar,
  name,
  category,
  color = "gray",
}: WorkCardProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 200,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.4 }}
      className={cn(
        "grid shrink-0 w-full h-full xl:grid-cols-2 gap-8",
        "p-8 rounded-xl",
        color === "gray"
          ? "bg-slate-100 text-primary-black"
          : "bg-primary-black text-white"
      )}
    >
      <div className="relative w-full h-full aspect-video rounded-[10px] overflow-hidden xl:block hidden">
        <Image
          src={img_url}
          alt="Work 1"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 xl:grid-cols-1 grid-cols-1 gap-6">
          <div className="relative w-full h-full aspect-square rounded-[10px] overflow-hidden xl:hidden block">
            <Image
              src={img_url}
              alt="Work 1"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <div className="spcae-y-4 text-left">
              <h4 className="text-[40px] font-medium">{title}</h4>
              <p className="leading-170">{description}</p>
            </div>
            <div className="flex items-center gap-3">
              {category.map((item, idx) => (
                <Badge
                  key={idx}
                  label={item}
                  theme={color === "gray" ? "light" : "dark"}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span>
            <QuotesIcon weight="fill" size={24} />
          </span>

          <p className="text-left leading-170">{quotes}</p>
        </div>
        <div className="px-8 flex items-center gap-3">
          <div className="relative aspect-square rounded-full w-[50px] bg-slate-200 overflow-hidden">
            <Image
              src={avatar}
              alt="Avatar Image"
              fill
              sizes="100%"
              className="object-cover"
            />
          </div>
          <p>{name}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default WorkCard;
