"use client";
import { useState, useRef, useEffect } from "react";
import { useCurrentUser } from "@/context/UserContext";
import { useInvitations } from "@/context/InvitationsContext";
import { getCampaignById, getUserById, BRANDS } from "@/data/mockData";

export function NotificationBell() {
  const currentUser = useCurrentUser();
  const { getForUser, getPendingForUser, respondInvitation } = useInvitations();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const myInvitations = getForUser(currentUser.id);
  const pending       = getPendingForUser(currentUser.id);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const statusColor = (status: string) => {
    if (status === "pending")  return "text-[#C4A456]";
    if (status === "accepted") return "text-[#6FAE98]";
    if (status === "rejected") return "text-[#A89EB8]";
    if (status === "occupied") return "text-[#BE7575]";
    return "text-[#A89EB8]";
  };

  const statusLabel = (status: string) => {
    if (status === "pending")  return "Pendiente";
    if (status === "accepted") return "Aceptada";
    if (status === "rejected") return "Rechazada";
    if (status === "occupied") return "Ocupada — otro ya aceptó";
    return status;
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="relative p-2 text-[#7B7490] hover:text-[#8B7EC8] transition-colors"
        aria-label="Notificaciones"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {pending.length > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-[#BE7575] text-white text-[10px] font-bold rounded-full flex items-center justify-center font-[family-name:var(--font-ibm-mono)]">
            {pending.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-[#E0D9F0] rounded-[6px] shadow-[0_4px_20px_rgba(139,126,200,0.15)] z-50">
          <div className="px-4 py-3 border-b border-[#E0D9F0]">
            <p className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
              Notificaciones
            </p>
            {pending.length > 0 && (
              <p className="text-sm text-[#C4A456] font-[family-name:var(--font-ibm-mono)] mt-0.5">
                {pending.length} pendiente{pending.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {myInvitations.length === 0 ? (
              <div className="px-4 py-6 text-center">
                <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">Sin notificaciones</p>
              </div>
            ) : (
              [...myInvitations].reverse().map(inv => {
                const campaign  = getCampaignById(inv.campaignId);
                const fromUser  = getUserById(inv.fromUserId);
                const brand     = campaign ? BRANDS.find(b => b.id === campaign.brandId) : null;
                const roleLabel = inv.role === "community_manager" ? "Community Manager" : "Diseñador";

                return (
                  <div key={inv.id} className="px-4 py-3 border-b border-[#F0EBF8] last:border-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#2D2635] truncate">
                          {campaign?.name ?? inv.campaignId}
                        </p>
                        {brand && (
                          <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] truncate">
                            {brand.name}
                          </p>
                        )}
                        <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mt-0.5">
                          {fromUser?.name ?? inv.fromUserId} · Como {roleLabel}
                        </p>
                        <p className={`text-sm font-[family-name:var(--font-ibm-mono)] mt-0.5 font-medium ${statusColor(inv.status)}`}>
                          {statusLabel(inv.status)}
                        </p>
                      </div>

                      {inv.status === "pending" && (
                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            onClick={() => respondInvitation(inv.id, true)}
                            className="text-sm px-2 py-1 bg-[#6FAE98] text-white rounded-sm font-[family-name:var(--font-ibm-mono)] hover:bg-[#5A9A84] transition-colors"
                          >
                            Aceptar
                          </button>
                          <button
                            onClick={() => respondInvitation(inv.id, false)}
                            className="text-sm px-2 py-1 bg-white border border-[#E0D9F0] text-[#7B7490] rounded-sm font-[family-name:var(--font-ibm-mono)] hover:border-[#BE7575] hover:text-[#BE7575] transition-colors"
                          >
                            Rechazar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
