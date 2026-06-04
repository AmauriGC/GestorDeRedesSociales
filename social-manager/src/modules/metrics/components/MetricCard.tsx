interface MetricCardProps {
  label:      string;
  value:      string | number;
  unit?:      string;
  delta?:     string;
  trend?:     "up" | "down" | "neutral";
  highlight?: boolean;
}

export function MetricCard({ label, value, unit, delta, trend = "neutral", highlight = false }: MetricCardProps) {
  const trendColor = trend === "up" ? "#6FAE98" : trend === "down" ? "#BE7575" : "#A89EB8";
  const trendArrow = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";

  return (
    <div className={`p-5 rounded-[6px] border transition-all ${
      highlight
        ? "bg-[#EDE8F7] border-[#C4B8E6]"
        : "bg-white border-[#E0D9F0] shadow-[0_1px_4px_rgba(139,126,200,0.10)]"
    }`}>
      <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
        {label}
      </p>
      <div className="flex items-end gap-1">
        <p className="text-2xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">
          {value}
        </p>
        {unit && (
          <p className="text-sm text-[#A89EB8] mb-0.5 font-[family-name:var(--font-ibm-mono)]">{unit}</p>
        )}
      </div>
      {delta && (
        <p className="text-sm mt-1 font-[family-name:var(--font-ibm-mono)]" style={{ color: trendColor }}>
          {trendArrow} {delta}
        </p>
      )}
    </div>
  );
}
