"use client";
import { clsx } from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  hint?: string;
}

export function Input({ label, error, hint, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          "w-full px-3 py-2 text-sm rounded-[4px]",
          "bg-white text-[#2D2635] placeholder:text-[#A89EB8]",
          "border transition-all duration-150 outline-none",
          "font-[family-name:var(--font-sans)]",
          error
            ? "border-[#BE7575] focus:ring-2 focus:ring-[#BE7575]/20"
            : "border-[#E0D9F0] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15",
          "disabled:opacity-50 disabled:bg-[#F7F4EF]",
          className,
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)] mt-0.5">
          ✕ {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-sm text-[#A89EB8] mt-0.5">{hint}</p>
      )}
    </div>
  );
}
