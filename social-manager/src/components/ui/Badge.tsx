import { clsx } from "clsx";

type BadgeVariant = "success" | "danger" | "warning" | "info" | "neutral" | "primary";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-[#EBF5F1] text-[#4A9480] border-[#6FAE98]/40",
  danger:  "bg-[#F5EBEB] text-[#9E5555] border-[#BE7575]/40",
  warning: "bg-[#F5F0E3] text-[#9E7E30] border-[#C4A456]/40",
  info:    "bg-[#EBF1F5] text-[#4A7A9E] border-[#6B9EC8]/40",
  neutral: "bg-[#F7F4EF] text-[#7B7490] border-[#E0D9F0]",
  primary: "bg-[#EDE8F7] text-[#6B56B0] border-[#C4B8E6]/40",
};

const dotStyles: Record<BadgeVariant, string> = {
  success: "bg-[#6FAE98]",
  danger:  "bg-[#BE7575]",
  warning: "bg-[#C4A456]",
  info:    "bg-[#6B9EC8]",
  neutral: "bg-[#A89EB8]",
  primary: "bg-[#8B7EC8]",
};

export function Badge({ label, variant = "neutral", dot = false, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm",
        "text-sm font-medium tracking-widest uppercase",
        "font-[family-name:var(--font-ibm-mono)] border",
        variantStyles[variant],
        className,
      )}
    >
      {dot && <span className={clsx("w-1.5 h-1.5 rounded-full shrink-0", dotStyles[variant])} />}
      {label}
    </span>
  );
}
