import Link from "next/link";
import type { Brand, DigitalScore } from "@/types";

const NETWORK_EMOJIS: Record<string, string> = {
  instagram: "📷", tiktok: "🎵", linkedin: "💼",
  facebook: "👥", x: "𝕏", youtube: "▶",
};

interface BrandCardProps {
  brand: Brand;
  latestScore?: DigitalScore;
  onEdit?:   () => void;
  onDelete?: () => void;
}

export function BrandCard({ brand, latestScore, onEdit, onDelete }: BrandCardProps) {
  const scoreColor =
    !latestScore            ? "#A89EB8" :
    latestScore.total >= 80 ? "#6FAE98" :
    latestScore.total >= 60 ? "#C4A456" : "#BE7575";

  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)] hover:border-[#C4B8E6] hover:shadow-[0_2px_8px_rgba(139,126,200,0.15)] transition-all">
      {/* Header — nombre + score */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#EDE8F7] rounded-[4px] flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-[#8B7EC8] font-[family-name:var(--font-serif)]">
              {brand.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
              {brand.name}
            </h3>
            <span className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
              {brand.type === "brand" ? "Marca" : "Perfil"}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-bold font-[family-name:var(--font-ibm-mono)]" style={{ color: scoreColor }}>
            {latestScore ? latestScore.total.toFixed(0) : "--"}
          </p>
          <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Score
          </p>
        </div>
      </div>

      {/* Networks */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {brand.networks.map(bp => (
          <span
            key={bp.id}
            className="flex items-center gap-1 text-sm px-2 py-0.5 bg-[#F7F4EF] border border-[#E0D9F0] rounded-sm font-[family-name:var(--font-ibm-mono)] text-[#7B7490]"
          >
            {NETWORK_EMOJIS[bp.networkCode]} {bp.handle || bp.networkCode}
          </span>
        ))}
      </div>

      {/* Seguidores + detalle */}
      <div className="flex items-center justify-between pt-3 border-t border-[#F0EBF8]">
        <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
          {brand.networks.reduce((s, bp) => s + bp.followers, 0).toLocaleString("es-MX")} seguidores
        </p>
        <Link
          href={`/brands/${brand.id}`}
          className="text-sm text-[#8B7EC8] hover:text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-colors"
        >
          Ver detalle →
        </Link>
      </div>

      {/* Botones de acción — visibles y clicables */}
      {(onEdit || onDelete) && (
        <div className="flex gap-2 mt-3 pt-3 border-t border-[#F0EBF8]">
          {onEdit && (
            <button
              onClick={e => { e.preventDefault(); onEdit(); }}
              className="flex-1 text-center text-sm py-1.5 border border-[#E0D9F0] rounded-[4px] text-[#8B7EC8] hover:bg-[#EDE8F7] hover:border-[#C4B8E6] transition-all font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide"
            >
              Editar
            </button>
          )}
          {onDelete && (
            <button
              onClick={e => { e.preventDefault(); onDelete(); }}
              className="flex-1 text-center text-sm py-1.5 border border-[#E0D9F0] rounded-[4px] text-[#A89EB8] hover:bg-[#F5EBEB] hover:text-[#BE7575] hover:border-[#BE7575]/30 transition-all font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide"
            >
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  );
}
