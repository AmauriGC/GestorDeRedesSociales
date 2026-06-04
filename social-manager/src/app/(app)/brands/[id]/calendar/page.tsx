"use client";
import { use } from "react";
import { useCurrentUser } from "@/context/UserContext";
import { RoleGate }       from "@/components/ui/RoleGate";
import { getBrandById, getPostsByBrand } from "@/data/mockData";
import { PostStatusBadge } from "@/modules/posts/components/PostStatusBadge";

const NETWORK_COLORS: Record<string, string> = {
  instagram: "#C13584", tiktok: "#010101", linkedin: "#0A66C2",
  facebook: "#1877F2", x: "#14171A", youtube: "#FF0000",
};

export default function BrandCalendarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id }      = use(params);
  const currentUser = useCurrentUser();
  const brand    = getBrandById(id);
  const posts    = getPostsByBrand(id);
  const scheduled = posts.filter(p => p.status === "scheduled" || p.status === "published");

  // Build a simple weekly grid for the current month
  const today = new Date();
  const year  = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay    = new Date(year, month, 1).getDay();
  const monthLabel  = today.toLocaleDateString("es-MX", { month: "long", year: "numeric" });

  const postsByDay: Record<number, typeof posts> = {};
  scheduled.forEach(p => {
    const d = p.scheduledAt ?? p.publishedAt;
    if (d) {
      const day = new Date(d).getDate();
      if (!postsByDay[day]) postsByDay[day] = [];
      postsByDay[day].push(p);
    }
  });

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyCells = Array.from({ length: firstDay }, (_, i) => i);

  const canEdit = currentUser.role === "community_manager" || currentUser.role === "admin";

  return (
    <RoleGate allowed={["admin", "community_manager", "client"]}>
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)] capitalize">
          {brand?.name} — Calendario {monthLabel}
        </h2>
        <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
          {scheduled.length} publicación{scheduled.length !== 1 ? "es" : ""} programada{scheduled.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Calendar grid */}
      <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
        {/* Days of week header */}
        <div className="grid grid-cols-7 border-b border-[#E0D9F0]">
          {["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"].map(d => (
            <div key={d} className="py-2 text-center text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7">
          {emptyCells.map(i => (
            <div key={`empty-${i}`} className="h-20 border-b border-r border-[#F0EBF8] bg-[#FAFAFA]" />
          ))}
          {days.map(day => {
            const dayPosts = postsByDay[day] ?? [];
            const isToday = day === today.getDate() && month === today.getMonth();
            return (
              <div
                key={day}
                className={`h-20 border-b border-r border-[#F0EBF8] p-1.5 relative ${
                  isToday ? "bg-[#F0EBF8]" : "hover:bg-[#FAF8FC]"
                } transition-colors`}
              >
                <span className={`text-sm font-[family-name:var(--font-ibm-mono)] ${
                  isToday ? "text-[#8B7EC8] font-bold" : "text-[#A89EB8]"
                }`}>
                  {day}
                </span>
                <div className="space-y-0.5 mt-0.5">
                  {dayPosts.slice(0, 2).map(p => (
                    <div
                      key={p.id}
                      className="text-[8px] px-1 py-0.5 rounded-sm text-white truncate"
                      style={{ backgroundColor: NETWORK_COLORS[p.networkCode] ?? "#8B7EC8" }}
                    >
                      {p.networkCode.toUpperCase()}
                    </div>
                  ))}
                  {dayPosts.length > 2 && (
                    <p className="text-[8px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                      +{dayPosts.length - 2} más
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Post list */}
      {scheduled.length > 0 && (
        <div className="bg-white border border-[#E0D9F0] rounded-[6px]">
          <div className="px-5 py-3 border-b border-[#E0D9F0] bg-[#F7F4EF]">
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
              Publicaciones programadas
            </p>
          </div>
          <ul className="divide-y divide-[#F0EBF8]">
            {scheduled.map(p => (
              <li key={p.id} className="px-5 py-3 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] uppercase font-semibold shrink-0"
                    style={{ color: NETWORK_COLORS[p.networkCode], backgroundColor: `${NETWORK_COLORS[p.networkCode]}18`, border: `1px solid ${NETWORK_COLORS[p.networkCode]}40` }}
                  >
                    {p.networkCode}
                  </span>
                  <p className="text-sm text-[#2D2635] truncate">{p.content.slice(0, 60)}…</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                    {(p.scheduledAt ?? p.publishedAt ?? "").slice(0, 10)}
                  </span>
                  <PostStatusBadge status={p.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!canEdit && (
        <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] text-center">
          Vista de solo lectura · Solo el CM puede reprogramar publicaciones
        </p>
      )}
    </div>
    </RoleGate>
  );
}
