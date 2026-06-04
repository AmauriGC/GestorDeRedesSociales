"use client";
import { useState, useMemo } from "react";
import { AUDIT_LOG } from "@/data/mockData";
import { Badge }      from "@/components/ui/Badge";

type AuditAction = "INSERT" | "UPDATE" | "DELETE" | "all";
type AuditTable  = "all" | "posts" | "brands" | "campaigns" | "users" | "digital_scores";

const ITEMS_PER_PAGE = 10;

const ACTION_VARIANT: Record<string, "success" | "danger" | "warning"> = {
  INSERT: "success",
  UPDATE: "warning",
  DELETE: "danger",
};

const TABLE_OPTIONS: { label: string; value: AuditTable }[] = [
  { label: "Todas",          value: "all"            },
  { label: "Posts",          value: "posts"          },
  { label: "Brands",         value: "brands"         },
  { label: "Campaigns",      value: "campaigns"      },
  { label: "Users",          value: "users"          },
  { label: "Digital Scores", value: "digital_scores" },
];

const ACTION_OPTIONS: { label: string; value: AuditAction }[] = [
  { label: "Todas",   value: "all"    },
  { label: "INSERT",  value: "INSERT" },
  { label: "UPDATE",  value: "UPDATE" },
  { label: "DELETE",  value: "DELETE" },
];

export default function AuditLogPage() {
  const [filterTable,  setFilterTable]  = useState<AuditTable>("all");
  const [filterAction, setFilterAction] = useState<AuditAction>("all");
  const [search,       setSearch]       = useState("");
  const [dateFrom,     setDateFrom]     = useState("");
  const [dateTo,       setDateTo]       = useState("");
  const [page,         setPage]         = useState(1);
  const [expandedId,   setExpandedId]   = useState<number | null>(null);

  const filtered = useMemo(() => {
    let result = [...AUDIT_LOG].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (filterTable  !== "all") result = result.filter(e => e.table  === filterTable);
    if (filterAction !== "all") result = result.filter(e => e.action === filterAction);
    if (dateFrom) result = result.filter(e => e.createdAt >= dateFrom);
    if (dateTo)   result = result.filter(e => e.createdAt <= dateTo + "T23:59:59Z");
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(e =>
        e.actorName.toLowerCase().includes(q) ||
        e.recordId.toLowerCase().includes(q)  ||
        e.table.toLowerCase().includes(q)
      );
    }
    return result;
  }, [filterTable, filterAction, search, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage   = Math.min(page, totalPages);
  const paginated  = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const clearFilters = () => {
    setDateFrom(""); setDateTo(""); setSearch("");
    setFilterTable("all"); setFilterAction("all");
    setPage(1);
  };

  const hasActiveFilters = filterTable !== "all" || filterAction !== "all" || search || dateFrom || dateTo;

  return (
    <div className="space-y-5">
      {/* Buscador */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A89EB8] text-sm font-[family-name:var(--font-ibm-mono)]">⌕</span>
        <input
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Buscar por actor, registro o tabla..."
          className="w-full pl-8 pr-4 py-2 text-sm border border-[#E0D9F0] rounded-[4px] bg-white text-[#2D2635] placeholder:text-[#A89EB8] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15 outline-none font-[family-name:var(--font-ibm-mono)]"
        />
      </div>

      {/* Filtro de fechas */}
      <div className="flex items-center gap-3 flex-wrap">
        <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest shrink-0">
          Rango de fechas:
        </p>
        <input
          type="date"
          value={dateFrom}
          onChange={e => { setDateFrom(e.target.value); setPage(1); }}
          className="text-sm px-2 py-1 border border-[#E0D9F0] rounded-[4px] bg-white text-[#7B7490] focus:border-[#8B7EC8] outline-none font-[family-name:var(--font-ibm-mono)]"
        />
        <span className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">→</span>
        <input
          type="date"
          value={dateTo}
          onChange={e => { setDateTo(e.target.value); setPage(1); }}
          className="text-sm px-2 py-1 border border-[#E0D9F0] rounded-[4px] bg-white text-[#7B7490] focus:border-[#8B7EC8] outline-none font-[family-name:var(--font-ibm-mono)]"
        />
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-[#BE7575] hover:text-[#A85050] font-[family-name:var(--font-ibm-mono)] transition-colors"
          >
            Limpiar filtros ×
          </button>
        )}
      </div>

      {/* Filtros tabla */}
      <div className="space-y-2">
        <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
          Filtrar por tabla
        </p>
        <div className="flex flex-wrap gap-2">
          {TABLE_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => { setFilterTable(opt.value); setPage(1); }}
              className={`text-sm px-3 py-1 rounded-sm border font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-all ${
                filterTable === opt.value
                  ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                  : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filtros acción */}
      <div className="space-y-2">
        <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
          Filtrar por acción
        </p>
        <div className="flex flex-wrap gap-2">
          {ACTION_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => { setFilterAction(opt.value); setPage(1); }}
              className={`text-sm px-3 py-1 rounded-sm border font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-all ${
                filterAction === opt.value
                  ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                  : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contador */}
      <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
        {filtered.length} de {AUDIT_LOG.length} entradas · Log inmutable
      </p>

      {/* Tabla */}
      <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E0D9F0] bg-[#F7F4EF]">
                {["#","Fecha","Tabla","Acción","Registro","Actor","Detalle"].map(h => (
                  <th key={h} className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-widest text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBF8]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3 py-8 text-center text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                    Sin resultados para los filtros aplicados
                  </td>
                </tr>
              ) : paginated.map(entry => {
                const isExpanded = expandedId === entry.id;
                const hasDetail  = entry.before || entry.after;
                const beforeKeys = entry.before ? Object.keys(entry.before) : [];
                const afterKeys  = entry.after  ? Object.keys(entry.after)  : [];
                const allKeys    = [...new Set([...beforeKeys, ...afterKeys])];

                return [
                  <tr
                    key={entry.id}
                    className={`transition-colors ${isExpanded ? "bg-[#F7F4EF]" : "hover:bg-[#FAF8FC]"}`}
                  >
                    <td className="px-3 py-2.5 text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">
                      {entry.id}
                    </td>
                    <td className="px-3 py-2.5 text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] whitespace-nowrap">
                      {entry.createdAt.slice(0, 16).replace("T", " ")}
                    </td>
                    <td className="px-3 py-2.5 text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                      {entry.table}
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge label={entry.action} variant={ACTION_VARIANT[entry.action]} />
                    </td>
                    <td className="px-3 py-2.5 text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                      {entry.recordId}
                    </td>
                    <td className="px-3 py-2.5 text-[#2D2635]">{entry.actorName}</td>
                    <td className="px-3 py-2.5">
                      {hasDetail ? (
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                          className="text-sm text-[#8B7EC8] hover:text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] transition-colors"
                        >
                          {isExpanded ? "▲ Ocultar" : "▼ Ver detalle"}
                        </button>
                      ) : (
                        <span className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">—</span>
                      )}
                    </td>
                  </tr>,

                  /* Fila expandible con diff before/after */
                  isExpanded && hasDetail ? (
                    <tr key={`${entry.id}-detail`} className="bg-[#F7F4EF]">
                      <td colSpan={7} className="px-5 py-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                          {entry.action !== "INSERT" && (
                            <div>
                              <p className="text-[10px] text-[#BE7575] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-2">
                                Antes
                              </p>
                              {allKeys.map(k => {
                                const val = entry.before?.[k];
                                const changed = entry.after?.[k] !== undefined && entry.before?.[k] !== entry.after?.[k];
                                return (
                                  <div key={k} className={`flex items-start gap-2 py-1 border-b border-[#F0EBF8] last:border-0 ${changed ? "bg-[#FFF0F0] -mx-2 px-2 rounded" : ""}`}>
                                    <span className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] w-24 shrink-0">{k}</span>
                                    <span className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">{val !== undefined ? String(val) : "—"}</span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          <div>
                            <p className="text-[10px] text-[#6FAE98] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-2">
                              {entry.action === "INSERT" ? "Nuevo registro" : "Después"}
                            </p>
                            {allKeys.map(k => {
                              const val = entry.after?.[k];
                              const changed = entry.before?.[k] !== undefined && entry.before?.[k] !== entry.after?.[k];
                              return (
                                <div key={k} className={`flex items-start gap-2 py-1 border-b border-[#F0EBF8] last:border-0 ${changed ? "bg-[#F0FFF5] -mx-2 px-2 rounded" : ""}`}>
                                  <span className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] w-24 shrink-0">{k}</span>
                                  <span className="text-sm text-[#6FAE98] font-[family-name:var(--font-ibm-mono)] font-medium">{val !== undefined ? String(val) : "—"}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : null,
                ];
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="text-sm px-3 py-1.5 border border-[#E0D9F0] rounded-sm font-[family-name:var(--font-ibm-mono)] text-[#7B7490] hover:border-[#C4B8E6] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            ← Anterior
          </button>
          <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
            Página {safePage} de {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="text-sm px-3 py-1.5 border border-[#E0D9F0] rounded-sm font-[family-name:var(--font-ibm-mono)] text-[#7B7490] hover:border-[#C4B8E6] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Siguiente →
          </button>
        </div>
      )}

      <p className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)] tracking-widest text-center">
        AUDIT LOG — INMUTABLE · Solo lectura · Sin soft delete
      </p>
    </div>
  );
}
