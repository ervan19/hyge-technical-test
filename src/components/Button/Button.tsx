import { cn } from "@/utils";
import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  rootClassName?: string;
}

const Button = ({ children, ...props }: Omit<ButtonProps, "icon">) => {
  return (
    <button
      className="py-2.5 px-4 w-fit bg-white/10 backdrop-blur-sm flex items-center gap-3 rounded-full font-medium cursor-pointer"
      {...props}
    >
      {children}
    </button>
  );
};

const ButtonWithIcon = ({
  children,
  icon,
  rootClassName,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "py-2.5 px-4 w-fit backdrop-blur-sm rounded-full font-medium",
        "flex items-center gap-3",
        "bg-white/10 cursor-pointer",
        rootClassName
      )}
      {...props}
    >
      {children}
      <span className="bg-white text-black aspect-square rounded-full w-10 grid place-items-center">
        {icon}
      </span>
    </button>
  );
};

export { Button, ButtonWithIcon };
