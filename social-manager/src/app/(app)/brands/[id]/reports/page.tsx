"use client";
import { use } from "react";
import { RoleGate } from "@/components/ui/RoleGate";
import { Button }   from "@/components/ui/Button";
import { Badge }    from "@/components/ui/Badge";
import { getBrandById, REPORTS } from "@/data/mockData";

export default function BrandReportsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id }    = use(params);
  const brand     = getBrandById(id);
  const reports   = REPORTS.filter(r => r.brandId === id);

  return (
    <RoleGate allowed={["admin", "client"]}>
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
            {brand?.name} — Reportes
          </h2>
          <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
            Exporta reportes en PDF o CSV
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">Exportar CSV</Button>
          <Button variant="primary" size="sm">Exportar PDF</Button>
        </div>
      </div>

      {/* Reports table */}
      {reports.length > 0 ? (
        <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E0D9F0] bg-[#F7F4EF]">
                {["Fecha","Tipo","Campaña","Generado por","Acción"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-widest text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBF8]">
              {reports.map(r => (
                <tr key={r.id} className="hover:bg-[#FAF8FC] transition-colors">
                  <td className="px-4 py-3 text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                    {r.generatedAt.slice(0, 10)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      label={r.type.toUpperCase()}
                      variant={r.type === "pdf" ? "danger" : "success"}
                    />
                  </td>
                  <td className="px-4 py-3 text-[#7B7490]">{r.campaignId ?? "—"}</td>
                  <td className="px-4 py-3 text-[#7B7490]">{r.generatedBy}</td>
                  <td className="px-4 py-3">
                    <button className="text-sm text-[#8B7EC8] hover:text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-colors">
                      Descargar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-[#E0D9F0] rounded-[6px] text-[#A89EB8]">
          <p className="text-3xl mb-2">◶</p>
          <p className="text-sm font-[family-name:var(--font-serif)]">Sin reportes generados</p>
          <p className="text-sm font-[family-name:var(--font-ibm-mono)] mt-1">Usa los botones de arriba para exportar</p>
        </div>
      )}

      {/* Export info */}
      <div className="bg-[#F0EBF8] border border-[#E0D9F0] rounded-[6px] p-4">
        <p className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-2">
          Información sobre reportes
        </p>
        <ul className="space-y-1">
          {[
            "PDF incluye: resumen de campañas, métricas por red social, score digital e historial.",
            "CSV incluye: tabla de publicaciones con métricas individuales.",
            "Los reportes se generan con datos al momento de la exportación.",
          ].map(t => (
            <li key={t} className="text-sm text-[#7B7490] flex gap-2">
              <span className="text-[#C4B8E6] shrink-0">→</span> {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
    </RoleGate>
  );
}
