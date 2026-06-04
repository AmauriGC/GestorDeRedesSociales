"use client";
import Link from "next/link";
import { StatsCard } from "./StatsCard";
import { useInvitations } from "@/context/InvitationsContext";
import { CAMPAIGNS, POSTS, getBrandById } from "@/data/mockData";
import type { User } from "@/types";

export function DashboardCM({ user }: { user: User }) {
  const { getPendingForUser } = useInvitations();
  const pendingInvitations = getPendingForUser(user.id);

  const myCampaigns = CAMPAIGNS.filter(c => c.team.some(m => m.userId === user.id) && c.status === "active");
  const myPostIds   = myCampaigns.flatMap(c => POSTS.filter(p => p.campaignId === c.id).map(p => p.id));
  const pendingReview = POSTS.filter(p => myPostIds.includes(p.id) && p.status === "review");
  const scheduled     = POSTS.filter(p => myPostIds.includes(p.id) && p.status === "scheduled");

  return (
    <div className="space-y-6">
      {/* CTA de invitaciones pendientes */}
      {pendingInvitations.length > 0 && (
        <div className="bg-[#EDE8F7] border border-[#C4B8E6] rounded-[6px] p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
              {pendingInvitations.length} invitación{pendingInvitations.length !== 1 ? "es" : ""} de campaña pendiente{pendingInvitations.length !== 1 ? "s" : ""}
            </p>
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mt-0.5">
              Revisa las notificaciones para aceptar o rechazar
            </p>
          </div>
          <span className="text-2xl text-[#8B7EC8]">◷</span>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Campañas activas"     value={myCampaigns.length}     icon="◎" trend="up"      delta="en progreso" />
        <StatsCard label="Posts en revisión"    value={pendingReview.length}   icon="◷" trend={pendingReview.length > 0 ? "down" : "up"} delta={pendingReview.length > 0 ? "requieren atención" : "al día"} />
        <StatsCard label="Posts programados"    value={scheduled.length}       icon="◈" trend="neutral" delta="próximamente" />
        <StatsCard label="Invitaciones pendientes" value={pendingInvitations.length} icon="○" trend={pendingInvitations.length > 0 ? "down" : "neutral"} delta="por responder" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Mis campañas activas */}
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Mis campañas activas
          </p>
          {myCampaigns.length === 0 ? (
            <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">Sin campañas asignadas</p>
          ) : (
            myCampaigns.map(c => {
              const brand = getBrandById(c.brandId);
              return (
                <div key={c.id} className="py-2 border-b border-[#F0EBF8] last:border-0">
                  <p className="text-sm font-medium text-[#2D2635]">{c.name}</p>
                  <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">{brand?.name ?? c.brandId}</p>
                </div>
              );
            })
          )}
          <Link href="/my-campaigns" className="block mt-3 text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)]">
            Ver todas mis campañas →
          </Link>
        </div>

        {/* Posts en revisión */}
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Posts esperando acción
          </p>
          {pendingReview.length === 0 ? (
            <p className="text-sm text-[#6FAE98] font-[family-name:var(--font-ibm-mono)]">✓ Todo al día</p>
          ) : (
            pendingReview.slice(0, 4).map(p => (
              <div key={p.id} className="py-2 border-b border-[#F0EBF8] last:border-0">
                <p className="text-sm text-[#2D2635] truncate">{p.content.slice(0, 60)}…</p>
                <p className="text-sm text-[#C4A456] font-[family-name:var(--font-ibm-mono)] mt-0.5 uppercase tracking-wide">en revisión</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
