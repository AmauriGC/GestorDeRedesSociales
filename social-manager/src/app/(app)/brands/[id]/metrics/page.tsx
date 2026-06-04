"use client";
import { use } from "react";
import { RoleGate }   from "@/components/ui/RoleGate";
import { MetricCard } from "@/modules/metrics/components/MetricCard";
import { ScoreGauge } from "@/modules/metrics/components/ScoreGauge";
import { getBrandById, getScoreByBrand, POST_METRICS, getPostsByBrand } from "@/data/mockData";

export default function BrandMetricsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const brand  = getBrandById(id);
  const scores = getScoreByBrand(id);
  const posts  = getPostsByBrand(id);
  const latest = scores[0];

  const publishedIds  = posts.filter(p => p.status === "published").map(p => p.id);
  const metrics       = POST_METRICS.filter(m => publishedIds.includes(m.postId));
  const totalLikes    = metrics.reduce((s, m) => s + m.likes, 0);
  const totalComments = metrics.reduce((s, m) => s + m.comments, 0);
  const totalShares   = metrics.reduce((s, m) => s + m.shares, 0);
  const totalReach    = metrics.reduce((s, m) => s + m.reach, 0);

  return (
    <RoleGate allowed={["admin", "community_manager", "client"]}>
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#EDE8F7] border border-[#E0D9F0] rounded-[6px] flex items-center justify-center">
          <span className="text-base font-bold text-[#8B7EC8] font-[family-name:var(--font-serif)]">
            {brand?.name.charAt(0) ?? "?"}
          </span>
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">
            {brand?.name ?? id}
          </h2>
          <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
            Métricas y Score Digital · {metrics.length} publicaciones con datos
          </p>
        </div>
      </div>

      {/* ── Engagement cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Likes totales"    value={totalLikes.toLocaleString("es-MX")}    trend="up"      delta="+12% vs anterior" />
        <MetricCard label="Comentarios"      value={totalComments.toLocaleString("es-MX")} trend="up"      delta="+5%"              />
        <MetricCard label="Compartidos"      value={totalShares.toLocaleString("es-MX")}   trend="up"      delta="+18%"             />
        <MetricCard label="Alcance total"    value={totalReach.toLocaleString("es-MX")}    trend="neutral" delta="estable"          />
      </div>

      {/* ── Score Digital ── */}
      {latest ? (
        <>
          <ScoreGauge score={latest} />

          {/* Fórmula explicativa */}
          <div className="bg-[#EDE8F7] border border-[#C4B8E6] rounded-[6px] p-4">
            <p className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-2">
              Fórmula del Score Digital
            </p>
            <p className="text-sm text-[#2D2635] font-[family-name:var(--font-mono)] font-medium">
              Score = (Consistencia × 0.30) + (Engagement × 0.40) + (Frecuencia × 0.30)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              {[
                { name: "Consistencia", def: "Posts en horarios pico / total posts", weight: "30%" },
                { name: "Engagement",   def: "(likes + coms + shares) / alcance total", weight: "40%" },
                { name: "Frecuencia",   def: "Posts realizados / meta del período",   weight: "30%" },
              ].map(c => (
                <div key={c.name} className="bg-white/60 rounded-[4px] p-3 border border-[#E0D9F0]">
                  <p className="text-sm font-semibold text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide">{c.name}</p>
                  <p className="text-[10px] text-[#7B7490] mt-1">{c.def}</p>
                  <p className="text-sm font-bold text-[#8B7EC8] mt-1.5 font-[family-name:var(--font-ibm-mono)]">Peso: {c.weight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Historial detallado */}
          {scores.length > 1 && (
            <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden">
              <div className="px-5 py-3 border-b border-[#E0D9F0] bg-[#F7F4EF]">
                <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                  Historial de Score Digital
                </p>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E0D9F0]">
                    {["Período","Consistencia","Engagement","Frecuencia","Total"].map(h => (
                      <th key={h} className="px-4 py-2 text-left text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EBF8]">
                  {scores.map(s => (
                    <tr key={s.period} className="hover:bg-[#FAF8FC]">
                      <td className="px-4 py-2.5 text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">{s.period}</td>
                      <td className="px-4 py-2.5 text-[#7B7490]">{s.consistency}</td>
                      <td className="px-4 py-2.5 text-[#7B7490]">{s.engagement}</td>
                      <td className="px-4 py-2.5 text-[#7B7490]">{s.frequency}</td>
                      <td className="px-4 py-2.5 font-bold text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)]">
                        {s.total.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-10 bg-white border border-[#E0D9F0] rounded-[6px] text-[#A89EB8]">
          <p className="text-3xl mb-2">◈</p>
          <p className="text-sm font-[family-name:var(--font-serif)]">Sin datos de score aún</p>
          <p className="text-sm font-[family-name:var(--font-ibm-mono)] mt-1">El score se calcula semanalmente a partir de publicaciones publicadas</p>
        </div>
      )}

      {/* ── Métricas por red social ── */}
      <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5">
        <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-4">
          Métricas por red social
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E0D9F0]">
                {["Red", "Seguidores", "Publicaciones", "Engagement rate"].map(h => (
                  <th key={h} className="pb-2 text-left text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBF8]">
              {brand?.networks.map(bp => {
                const networkPosts = posts.filter(p => p.networkCode === bp.networkCode && p.status === "published");
                return (
                  <tr key={bp.id} className="hover:bg-[#FAF8FC] transition-colors">
                    <td className="py-2.5 text-[#2D2635] font-[family-name:var(--font-ibm-mono)] uppercase text-sm">{bp.networkCode}</td>
                    <td className="py-2.5 text-[#7B7490]">{bp.followers.toLocaleString("es-MX")}</td>
                    <td className="py-2.5 text-[#7B7490]">{networkPosts.length}</td>
                    <td className="py-2.5 text-[#6FAE98] font-semibold">
                      {networkPosts.length > 0 ? "3.2%" : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
    </RoleGate>
  );
}
