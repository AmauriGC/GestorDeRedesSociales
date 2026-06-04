"use client";
import { clsx } from "clsx";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string | null;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({ label, error, options, placeholder, className, id, ...props }: SelectProps) {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)]"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={clsx(
          "w-full px-3 py-2 text-sm rounded-[4px] bg-white",
          "border transition-all duration-150 outline-none cursor-pointer",
          "text-[#2D2635] font-[family-name:var(--font-sans)]",
          error
            ? "border-[#BE7575] focus:ring-2 focus:ring-[#BE7575]/20"
            : "border-[#E0D9F0] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15",
          "disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)] mt-0.5">
          ✕ {error}
        </p>
      )}
    </div>
  );
}
