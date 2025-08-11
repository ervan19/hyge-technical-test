import { StarIcon } from "@phosphor-icons/react";
import Image from "next/image";
import React from "react";
import Avatar from "@/features/Works/assets/Avatar3.jpg";
import { cn } from "@/utils";

const TestimonialsCard = ({
  message,
  name = "Emily Carter",
  highlight = false,
}: {
  message: string;
  name?: string;
  highlight?: boolean;
}) => {
  return (
    <div
      className={cn(
        "p-6 rounded-xl border border-slate-300  space-y-16 aspect-square w-80 mx-6",
        highlight ? "bg-slate-200" : "bg-slate-50"
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <span key={idx}>
              <StarIcon
                size={20}
                weight="fill"
                className="text-primary-black"
              />
            </span>
          ))}
        </div>
        <p className="text-left">{message}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative aspect-square rounded-full w-[50px] bg-slate-200 overflow-hidden">
          <Image
            src={Avatar}
            alt="Avatar Image"
            fill
            sizes="100%"
            className="object-cover"
          />
        </div>
        <p>{name}</p>
      </div>
    </div>
  );
};

export default TestimonialsCard;
