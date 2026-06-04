import { clsx } from "clsx";

interface StatsCardProps {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  icon?: string;
  accent?: string;
}

export function StatsCard({ label, value, delta, trend = "neutral", icon, accent = "#8B7EC8" }: StatsCardProps) {
  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
          {label}
        </p>
        {icon && (
          <span className="text-lg" style={{ color: accent }}>{icon}</span>
        )}
      </div>
      <p className="text-2xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)] mb-1">
        {value}
      </p>
      {delta && (
        <p className={clsx(
          "text-sm font-[family-name:var(--font-ibm-mono)]",
          trend === "up"   && "text-[#6FAE98]",
          trend === "down" && "text-[#BE7575]",
          trend === "neutral" && "text-[#A89EB8]",
        )}>
          {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {delta}
        </p>
      )}
    </div>
  );
}
