"use client";
import Link from "next/link";
import { StatsCard }     from "./StatsCard";
import { RecentActivity } from "./RecentActivity";
import { USERS, BRANDS, CAMPAIGNS, DIGITAL_SCORES, AUDIT_LOG, POSTS } from "@/data/mockData";

export function DashboardAdmin() {
  const activeUsers   = USERS.filter(u => !u.deletedAt);
  const cms           = activeUsers.filter(u => u.role === "community_manager");
  const designers     = activeUsers.filter(u => u.role === "designer");
  const clients       = activeUsers.filter(u => u.role === "client");

  const activeBrands    = BRANDS.filter(b => !b.deletedAt);
  const activeCampaigns = CAMPAIGNS.filter(c => c.status === "active");

  const oneWeekAgo   = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const postsThisWeek = POSTS.filter(p => p.createdAt >= oneWeekAgo).length;

  const avgScore = DIGITAL_SCORES.length
    ? (DIGITAL_SCORES.reduce((s, d) => s + d.total, 0) / DIGITAL_SCORES.length).toFixed(1)
    : "—";

  const recentLogs = [...AUDIT_LOG].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);

  /* Alertas del sistema */
  const cmsWithoutCategories      = cms.filter(u => u.categories.length === 0);
  const designersWithoutCategories = designers.filter(u => u.categories.length === 0);
  const campaignsWithoutCM        = activeCampaigns.filter(c => !c.team.some(m => m.role === "community_manager"));

  const hasAlerts = cmsWithoutCategories.length > 0 || designersWithoutCategories.length > 0 || campaignsWithoutCM.length > 0;

  const actionColors: Record<string, string> = {
    INSERT: "#6FAE98",
    UPDATE: "#C4A456",
    DELETE: "#BE7575",
  };

  return (
    <div className="space-y-6">

      {/* ── KPIs ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Usuarios activos"
          value={activeUsers.length}
          delta={`${cms.length} CM · ${designers.length} Dis. · ${clients.length} Cli.`}
          trend="up"
          icon="○"
        />
        <StatsCard
          label="Campañas activas"
          value={activeCampaigns.length}
          delta={`${activeBrands.length} marcas en el sistema`}
          trend="neutral"
          icon="◎"
        />
        <StatsCard
          label="Posts esta semana"
          value={postsThisWeek}
          delta="últimos 7 días"
          trend={postsThisWeek > 0 ? "up" : "neutral"}
          icon="◈"
        />
        <StatsCard
          label="Score promedio"
          value={avgScore}
          delta="promedio global"
          trend="up"
          icon="◉"
        />
      </div>

      {/* ── Alertas del sistema ── */}
      {hasAlerts && (
        <div className="bg-[#FFF8EC] border border-[#C4A456] rounded-[6px] p-4 space-y-2">
          <p className="text-sm text-[#C4A456] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest font-bold">
            ⚠ Alertas del sistema
          </p>
          {cmsWithoutCategories.map(u => (
            <div key={u.id} className="flex items-center justify-between">
              <p className="text-sm text-[#2D2635]">
                CM <span className="font-semibold">{u.name}</span> no tiene categorías asignadas — no aparecerá en recomendaciones.
              </p>
              <Link href="/admin/users" className="text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)] shrink-0 ml-3">
                Editar →
              </Link>
            </div>
          ))}
          {designersWithoutCategories.map(u => (
            <div key={u.id} className="flex items-center justify-between">
              <p className="text-sm text-[#2D2635]">
                Diseñador <span className="font-semibold">{u.name}</span> no tiene categorías asignadas.
              </p>
              <Link href="/admin/users" className="text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)] shrink-0 ml-3">
                Editar →
              </Link>
            </div>
          ))}
          {campaignsWithoutCM.map(c => (
            <div key={c.id} className="flex items-center justify-between">
              <p className="text-sm text-[#2D2635]">
                Campaña <span className="font-semibold">{c.name}</span> no tiene CM asignado.
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ── Columnas principales ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Actividad reciente — 2/3 */}
        <div className="lg:col-span-2">
          <RecentActivity posts={POSTS} />
        </div>

        {/* Panel lateral — 1/3 */}
        <div className="space-y-4">

          {/* Estado del equipo */}
          <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
              Community Managers
            </p>
            {cms.length === 0 ? (
              <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">Sin CMs registrados</p>
            ) : (
              cms.map(cm => {
                const cmCampaigns = activeCampaigns.filter(c => c.team.some(m => m.userId === cm.id)).length;
                return (
                  <div key={cm.id} className="flex items-center justify-between py-1.5 border-b border-[#F0EBF8] last:border-0">
                    <div>
                      <p className="text-sm font-medium text-[#2D2635]">{cm.name}</p>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {cm.categories.slice(0, 2).map(c => (
                          <span key={c.id} className="text-[8px] px-1 py-0.5 bg-[#EDE8F7] border border-[#C4B8E6] rounded-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)]">
                            {c.name}
                          </span>
                        ))}
                        {cm.categories.length === 0 && (
                          <span className="text-[8px] text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">Sin categorías</span>
                        )}
                      </div>
                    </div>
                    <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] shrink-0 ml-2">
                      {cmCampaigns} camp.
                    </span>
                  </div>
                );
              })
            )}
            <Link href="/admin/users?role=community_manager" className="block mt-3 text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)]">
              Gestionar usuarios →
            </Link>
          </div>

          {/* Auditoría reciente */}
          <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
              Auditoría reciente
            </p>
            {recentLogs.map(log => (
              <div key={log.id} className="flex items-center justify-between py-1.5 border-b border-[#F0EBF8] last:border-0">
                <div>
                  <p className="text-sm text-[#2D2635] font-medium">{log.table}</p>
                  <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">{log.actorName}</p>
                </div>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] font-bold"
                  style={{ color: actionColors[log.action], backgroundColor: `${actionColors[log.action]}18` }}
                >
                  {log.action}
                </span>
              </div>
            ))}
            <Link href="/admin/audit-log" className="block mt-3 text-sm text-[#8B7EC8] hover:underline font-[family-name:var(--font-ibm-mono)]">
              Ver auditoría completa →
            </Link>
          </div>

          {/* Accesos rápidos */}
          <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
              Acciones rápidas
            </p>
            {[
              { label: "Gestionar usuarios",  href: "/admin/users",    icon: "○" },
              { label: "Roles y privilegios", href: "/admin/roles",    icon: "◌" },
              { label: "Catálogos",           href: "/admin/catalogs", icon: "◫" },
              { label: "Log de auditoría",    href: "/admin/audit-log",icon: "◶" },
            ].map(a => (
              <Link
                key={a.href}
                href={a.href}
                className="flex items-center gap-2 py-1.5 border-b border-[#F0EBF8] last:border-0 text-sm text-[#4A4258] hover:text-[#8B7EC8] transition-colors"
              >
                <span className="text-[#8B7EC8]">{a.icon}</span>
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
