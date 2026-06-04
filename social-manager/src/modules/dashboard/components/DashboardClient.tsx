"use client";
import Link from "next/link";
import { StatsCard }      from "./StatsCard";
import { useInvitations } from "@/context/InvitationsContext";
import { useCampaigns }   from "@/context/CampaignsContext";
import { POSTS, DIGITAL_SCORES, getBrandByOwner, getUserById } from "@/data/mockData";
import type { User } from "@/types";

export function DashboardClient({ user }: { user: User }) {
  const { getSentByCampaign } = useInvitations();
  const { campaigns }         = useCampaigns();

  const myBrand     = getBrandByOwner(user.id);
  const myCampaigns = campaigns.filter(c => c.brandId === myBrand?.id);

  const myPosts         = myBrand ? POSTS.filter(p => p.brandId === myBrand.id) : [];
  const pendingApproval = myPosts.filter(p => p.status === "review");
  const published       = myPosts.filter(p => p.status === "published");

  const latestScore = myBrand
    ? DIGITAL_SCORES.filter(s => s.brandId === myBrand.id).sort((a,b) => b.period.localeCompare(a.period))[0]
    : null;

  return (
    <div className="space-y-6">

      {/* CTA principal: aprobaciones pendientes */}
      {pendingApproval.length > 0 && (
        <div className="bg-[#FFF8EC] border border-[#C4A456] rounded-[6px] p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
              {pendingApproval.length} publicación{pendingApproval.length !== 1 ? "es" : ""} pendiente{pendingApproval.length !== 1 ? "s" : ""} de aprobación
            </p>
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mt-0.5">
              Tu equipo está esperando tu revisión para continuar
            </p>
          </div>
          <Link
            href="/approvals"
            className="shrink-0 text-sm px-4 py-2 bg-[#C4A456] text-white rounded-[4px] font-[family-name:var(--font-ibm-mono)] hover:bg-[#A8883A] transition-colors"
          >
            Revisar ahora →
          </Link>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Pendientes de aprobación" value={pendingApproval.length} icon="◷" trend={pendingApproval.length > 0 ? "down" : "up"} delta={pendingApproval.length > 0 ? "requieren atención" : "al día"} />
        <StatsCard label="Publicadas"               value={published.length}       icon="◈" trend="up"      delta="total histórico" />
        <StatsCard label="Campañas"                 value={myCampaigns.length}     icon="◎" trend="neutral" delta="en el sistema" />
        <StatsCard label="Score digital"            value={latestScore ? `${latestScore.total}` : "—"} icon="◉" trend="up" delta={latestScore ? latestScore.period : "sin datos"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Últimas publicaciones publicadas */}
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Últimas publicaciones
          </p>
          {published.length === 0 ? (
            <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">Aún no hay publicaciones publicadas</p>
          ) : (
            published.slice(0, 4).map(p => (
              <div key={p.id} className="py-2 border-b border-[#F0EBF8] last:border-0">
                <p className="text-sm text-[#2D2635] truncate">{p.content.slice(0, 60)}…</p>
                <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-0.5 uppercase tracking-wide">{p.networkCode}</p>
              </div>
            ))
          )}
          {myBrand && (
            <Link href={`/brands/${myBrand.id}`} className="block mt-3 text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)]">
              Ver mi cuenta →
            </Link>
          )}
        </div>

        {/* Estado de campañas */}
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Estado de mis campañas
          </p>

          {myCampaigns.length === 0 ? (
            /* CTA: sin campañas */
            <div className="text-center py-6 space-y-3">
              <p className="text-2xl text-[#C4B8E6]">◎</p>
              <p className="text-sm font-[family-name:var(--font-serif)] text-[#2D2635]">Aún no tienes campañas</p>
              <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                Crea tu primera campaña para comenzar a gestionar tu presencia digital con un equipo profesional.
              </p>
              {myBrand && (
                <Link
                  href={`/brands/${myBrand.id}`}
                  className="inline-block text-sm px-4 py-2 bg-[#8B7EC8] text-white rounded-[4px] font-[family-name:var(--font-ibm-mono)] hover:bg-[#6B56B0] transition-colors"
                >
                  Ir a Mi cuenta →
                </Link>
              )}
            </div>
          ) : (
            myCampaigns.map(c => {
              const hasCM      = c.team.some(m => m.role === "community_manager");
              const cmMember   = c.team.find(m => m.role === "community_manager");
              const cmUser     = cmMember ? getUserById(cmMember.userId) : null;
              const invitations = getSentByCampaign(c.id).filter(i => i.role === "community_manager");
              const pendingInvs = invitations.filter(i => i.status === "pending").length;

              return (
                <div key={c.id} className="py-2.5 border-b border-[#F0EBF8] last:border-0">
                  <p className="text-sm font-medium text-[#2D2635] truncate">{c.name}</p>
                  {hasCM ? (
                    <p className="text-sm text-[#6FAE98] font-[family-name:var(--font-ibm-mono)] mt-0.5">
                      ✓ CM: {cmUser?.name ?? cmMember?.name ?? "Asignado"}
                    </p>
                  ) : pendingInvs > 0 ? (
                    <p className="text-sm text-[#C4A456] font-[family-name:var(--font-ibm-mono)] mt-0.5">
                      ⏳ Esperando respuesta de {pendingInvs} CM{pendingInvs !== 1 ? "s" : ""}
                    </p>
                  ) : (
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">
                        Sin CM asignado
                      </p>
                      {myBrand && (
                        <Link
                          href={`/brands/${myBrand.id}/campaigns/${c.id}/team`}
                          className="text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)]"
                        >
                          Invitar CM →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
