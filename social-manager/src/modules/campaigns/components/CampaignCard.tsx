import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Campaign } from "@/types";

interface CampaignCardProps {
  campaign: Campaign;
}

const STATUS_MAP: Record<Campaign["status"], { label: string; variant: "success" | "warning" | "neutral" }> = {
  active:   { label: "Activa",    variant: "success" },
  paused:   { label: "Pausada",   variant: "warning" },
  finished: { label: "Finalizada",variant: "neutral" },
};

export function CampaignCard({ campaign }: CampaignCardProps) {
  const cfg = STATUS_MAP[campaign.status];
  const cmMember = campaign.team.find(m => m.role === "community_manager");
  const designers = campaign.team.filter(m => m.role === "designer");

  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)] hover:border-[#C4B8E6] transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)] pr-2">
          {campaign.name}
        </h3>
        <Badge label={cfg.label} variant={cfg.variant} dot />
      </div>

      {/* Objective */}
      <p className="text-sm text-[#7B7490] leading-relaxed mb-4 line-clamp-2">
        {campaign.objective}
      </p>

      {/* Team */}
      <div className="flex items-center gap-2 mb-4">
        {cmMember && (
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 bg-[#EDE8F7] rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#8B7EC8]">
                {cmMember.name.charAt(0)}
              </span>
            </div>
            <span className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
              CM
            </span>
          </div>
        )}
        {designers.map(d => (
          <div key={d.userId} className="w-6 h-6 bg-[#F7F4EF] border border-[#E0D9F0] rounded-full flex items-center justify-center">
            <span className="text-[10px] text-[#A89EB8]">{d.name.charAt(0)}</span>
          </div>
        ))}
        <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
          {campaign.team.length} miembro{campaign.team.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm font-[family-name:var(--font-ibm-mono)] text-[#A89EB8] mb-3">
        <span>{campaign.postsCount} publicaciones</span>
        <span>{campaign.startDate.slice(0, 7)} → {campaign.endDate.slice(0, 7)}</span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-[#F0EBF8]">
        <Link
          href={`/brands/${campaign.brandId}/campaigns/${campaign.id}/posts`}
          className="flex-1 text-center text-sm py-1.5 border border-[#E0D9F0] rounded-[4px] text-[#7B7490] hover:bg-[#F7F4EF] hover:text-[#8B7EC8] transition-all font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide"
        >
          Publicaciones
        </Link>
        <Link
          href={`/brands/${campaign.brandId}/campaigns/${campaign.id}/team`}
          className="flex-1 text-center text-sm py-1.5 border border-[#E0D9F0] rounded-[4px] text-[#7B7490] hover:bg-[#F7F4EF] hover:text-[#8B7EC8] transition-all font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide"
        >
          Equipo
        </Link>
      </div>
    </div>
  );
}
