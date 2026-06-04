import { clsx } from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingStyles = {
  none: "",
  sm:   "p-4",
  md:   "p-5",
  lg:   "p-6",
};

export function Card({ children, className, padding = "md" }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-white border border-[#E0D9F0] rounded-[6px]",
        "shadow-[0_1px_4px_rgba(139,126,200,0.10)]",
        paddingStyles[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-[#7B7490] mt-0.5">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function CardDivider() {
  return <div className="border-t border-[#E0D9F0] my-4" />;
}
