"use client";
import { StatsCard } from "./StatsCard";
import { useInvitations } from "@/context/InvitationsContext";
import { CAMPAIGNS, POSTS, getBrandById } from "@/data/mockData";
import type { User } from "@/types";

export function DashboardDesigner({ user }: { user: User }) {
  const { getPendingForUser } = useInvitations();
  const pendingInvitations = getPendingForUser(user.id);

  const myCampaigns = CAMPAIGNS.filter(c => c.team.some(m => m.userId === user.id) && c.status === "active");
  const myDrafts    = POSTS.filter(p => p.createdBy === user.id && p.status === "draft");
  const myInReview  = POSTS.filter(p => p.createdBy === user.id && p.status === "review");

  return (
    <div className="space-y-6">
      {/* CTA de invitaciones */}
      {pendingInvitations.length > 0 && (
        <div className="bg-[#EDE8F7] border border-[#C4B8E6] rounded-[6px] p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
              {pendingInvitations.length} invitación{pendingInvitations.length !== 1 ? "es" : ""} pendiente{pendingInvitations.length !== 1 ? "s" : ""}
            </p>
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mt-0.5">
              Revisa la campana de notificaciones para responder
            </p>
          </div>
          <span className="text-2xl text-[#8B7EC8]">◷</span>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Campañas activas"    value={myCampaigns.length}      icon="◎" trend="neutral" delta="asignadas" />
        <StatsCard label="Mis borradores"      value={myDrafts.length}         icon="◉" trend="neutral" delta="en progreso" />
        <StatsCard label="En revisión"         value={myInReview.length}       icon="◷" trend={myInReview.length > 0 ? "down" : "up"} delta="esperando CM" />
        <StatsCard label="Invitaciones"        value={pendingInvitations.length} icon="○" trend="neutral" delta="por responder" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Campañas asignadas */}
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Mis campañas
          </p>
          {myCampaigns.length === 0 ? (
            <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">Sin campañas asignadas aún</p>
          ) : (
            myCampaigns.map(c => {
              const brand = getBrandById(c.brandId);
              const myPostsInCampaign = myDrafts.filter(p => p.campaignId === c.id).length;
              return (
                <div key={c.id} className="py-2 border-b border-[#F0EBF8] last:border-0">
                  <p className="text-sm font-medium text-[#2D2635]">{c.name}</p>
                  <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                    {brand?.name ?? c.brandId} · {myPostsInCampaign} borrador{myPostsInCampaign !== 1 ? "es" : ""} míos
                  </p>
                </div>
              );
            })
          )}
        </div>

        {/* Mis borradores activos */}
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Mis borradores recientes
          </p>
          {myDrafts.length === 0 ? (
            <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">Sin borradores activos</p>
          ) : (
            myDrafts.slice(0, 4).map(p => (
              <div key={p.id} className="py-2 border-b border-[#F0EBF8] last:border-0">
                <p className="text-sm text-[#2D2635] truncate">{p.content.slice(0, 60)}…</p>
                <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-0.5 uppercase tracking-wide">{p.networkCode}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
