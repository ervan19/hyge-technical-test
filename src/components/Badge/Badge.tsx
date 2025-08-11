"use client";
import React from "react";
import { cn } from "@/utils";

const Badge = ({
  label,
  withSlighty = false,
  theme = "light",
}: {
  label: string;
  withSlighty?: boolean;
  theme?: "dark" | "light";
}) => {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        "rounded-full  w-fit",
        "py-2 px-3",
        theme === "light" ? "bg-zinc-800" : "bg-white/10"
      )}
    >
      {withSlighty ? (
        <div className="grid place-items-center rounded-full aspect-square w-6 bg-zinc-400">
          <div className="grid place-items-center rounded-full aspect-square w-4 bg-zinc-200">
            <div className="grid place-items-center rounded-full aspect-square w-3 bg-white"></div>
          </div>
        </div>
      ) : null}
      <p className="text-zinc-100 font-medium">{label}</p>
    </div>
  );
};

export { Badge };
