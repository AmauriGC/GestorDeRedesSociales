import type { DigitalScore } from "@/types";

interface ScoreGaugeProps {
  score: DigitalScore;
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
          {label}
        </span>
        <span className="text-sm font-semibold font-[family-name:var(--font-ibm-mono)]" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="h-1.5 bg-[#F0EBF8] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
  const total = score.total;
  const color =
    total >= 80 ? "#6FAE98" :
    total >= 60 ? "#C4A456" : "#BE7575";

  const label =
    total >= 80 ? "Excelente" :
    total >= 60 ? "Regular"   : "Necesita mejora";

  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
      {/* Score principal */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-1">
            Score Digital — {score.period}
          </p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold font-[family-name:var(--font-serif)]" style={{ color }}>
              {total.toFixed(1)}
            </span>
            <span className="text-sm text-[#A89EB8] mb-1 font-[family-name:var(--font-ibm-mono)]">/ 100</span>
          </div>
        </div>
        <div
          className="px-3 py-1 rounded-sm text-sm font-medium font-[family-name:var(--font-ibm-mono)] border"
          style={{ color, borderColor: `${color}40`, backgroundColor: `${color}15` }}
        >
          {label}
        </div>
      </div>

      {/* Barras por componente */}
      <div className="border-t border-[#F0EBF8] pt-4">
        <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
          Desglose — Fórmula: Consistencia×0.30 + Engagement×0.40 + Frecuencia×0.30
        </p>
        <ScoreBar label="Consistencia (30%)" value={score.consistency} color="#8B7EC8" />
        <ScoreBar label="Engagement (40%)"   value={score.engagement}  color="#6B9EC8" />
        <ScoreBar label="Frecuencia (30%)"   value={score.frequency}   color="#6FAE98" />
      </div>
    </div>
  );
}
