"use client";
import { clsx } from "clsx";

type Variant = "primary" | "ghost" | "danger" | "secondary";
type Size    = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:   "bg-[#8B7EC8] text-white hover:bg-[#6B56B0] border border-[#8B7EC8]",
  ghost:     "bg-transparent text-[#8B7EC8] border border-[#8B7EC8] hover:bg-[#EDE8F7]",
  danger:    "bg-[#BE7575] text-white hover:bg-[#a85f5f] border border-[#BE7575]",
  secondary: "bg-[#F7F4EF] text-[#2D2635] border border-[#E0D9F0] hover:bg-[#EDE8F7]",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-2.5 text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-[4px]",
        "font-[family-name:var(--font-ibm-mono)] font-medium tracking-wide",
        "transition-all duration-150 cursor-pointer",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {loading && (
        <span className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
