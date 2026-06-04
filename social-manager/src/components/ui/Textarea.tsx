"use client";
import { clsx } from "clsx";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string | null;
  hint?: string;
  charCount?: number;
  charLimit?: number;
}

export function Textarea({ label, error, hint, charCount, charLimit, className, id, ...props }: TextareaProps) {
  const areaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  const nearLimit = charLimit && charCount !== undefined && charCount > charLimit * 0.85;
  const overLimit = charLimit && charCount !== undefined && charCount > charLimit;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={areaId}
          className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)]"
        >
          {label}
        </label>
      )}
      <textarea
        id={areaId}
        className={clsx(
          "w-full px-3 py-2 text-sm rounded-[4px] resize-none",
          "bg-white text-[#2D2635] placeholder:text-[#A89EB8]",
          "border transition-all duration-150 outline-none",
          "font-[family-name:var(--font-sans)]",
          error || overLimit
            ? "border-[#BE7575] focus:ring-2 focus:ring-[#BE7575]/20"
            : "border-[#E0D9F0] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15",
          className,
        )}
        {...props}
      />
      <div className="flex items-start justify-between gap-2">
        <div>
          {error && (
            <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">
              ✕ {error}
            </p>
          )}
          {hint && !error && (
            <p className="text-sm text-[#A89EB8]">{hint}</p>
          )}
        </div>
        {charLimit !== undefined && charCount !== undefined && (
          <p
            className={clsx(
              "text-sm shrink-0 font-[family-name:var(--font-ibm-mono)]",
              overLimit  ? "text-[#BE7575]" :
              nearLimit  ? "text-[#C4A456]" :
                           "text-[#A89EB8]",
            )}
          >
            {charCount}/{charLimit}
          </p>
        )}
      </div>
    </div>
  );
}
