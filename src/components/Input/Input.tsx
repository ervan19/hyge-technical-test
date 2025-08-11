import React, { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  isRequired?: boolean;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  isRequired?: boolean;
}

const Input = ({ label, isRequired, ...props }: InputProps) => {
  return (
    <div className="space-y-3 w-full">
      <label htmlFor={props.name} className="flex items-start gap-1">
        {label} {isRequired && <span className="text-red-600">*</span>}
      </label>
      <input
        type="text"
        className="bg-zinc-100 border border-zinc-200 rounded-md px-3 py-2 h-12 w-full placeholder:text-zinc-400 focus-within:outline-1 focus-within:outline-primary-black"
        {...props}
      />
    </div>
  );
};

const TextArea = ({ label, isRequired, ...props }: TextareaProps) => {
  return (
    <div className="space-y-3 w-full">
      <label htmlFor={props.name} className="flex items-start gap-1">
        {label} {isRequired && <span className="text-red-600">*</span>}
      </label>
      <textarea
        className="bg-zinc-100 border border-zinc-200 rounded-md px-3 py-2 w-full placeholder:text-zinc-400 focus-within:outline-1 focus-within:outline-primary-black"
        rows={4}
        {...props}
      />
    </div>
  );
};

export { Input, TextArea };
