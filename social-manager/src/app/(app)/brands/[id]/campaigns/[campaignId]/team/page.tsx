"use client";
import { use, useState } from "react";
import { getCampaignById, getUserById, USERS, CATEGORIES } from "@/data/mockData";
import { useCurrentUser } from "@/context/UserContext";
import { useInvitations }  from "@/context/InvitationsContext";
import { useCampaigns }    from "@/context/CampaignsContext";
import { sortBySharedCategories, countSharedCategories } from "@/lib/recommendations";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function CampaignTeamPage({ params }: { params: Promise<{ id: string; campaignId: string }> }) {
  const { campaignId } = use(params);
  const currentUser = useCurrentUser();
  const { campaigns }  = useCampaigns();
  // Busca primero en contexto (campañas creadas en sesión), luego en mock data
  const campaign = campaigns.find(c => c.id === campaignId) ?? getCampaignById(campaignId);
  const { sendInvitation, getSentByCampaign } = useInvitations();

  const [selectedCMs,       setSelectedCMs]       = useState<string[]>([]);
  const [selectedDesigners, setSelectedDesigners] = useState<string[]>([]);
  const [inviteSent,        setInviteSent]         = useState(false);

  if (!campaign) {
    return <p className="text-sm text-[#A89EB8]">Campaña no encontrada</p>;
  }

  const campaignInvitations = getSentByCampaign(campaignId);

  // Categorías de la campaña resueltas
  const campaignCategoryRefs = campaign.categories.map(id => {
    const cat = CATEGORIES.find(c => c.id === id);
    return cat ? { id: cat.id, name: cat.name } : { id, name: id };
  });

  // Miembros actuales del equipo
  const currentCM        = campaign.team.find(m => m.role === "community_manager");
  const currentDesigners = campaign.team.filter(m => m.role === "designer");

  // Invitaciones enviadas para esta campaña
  const cmInvitations       = campaignInvitations.filter(i => i.role === "community_manager");
  const designerInvitations = campaignInvitations.filter(i => i.role === "designer");

  // Listas ordenadas por categorías compartidas
  const allCMs       = sortBySharedCategories(USERS.filter(u => u.role === "community_manager"), campaignCategoryRefs);
  const allDesigners = sortBySharedCategories(USERS.filter(u => u.role === "designer"),          campaignCategoryRefs);

  const canInviteCMs       = currentUser.role === "client" && !currentCM;
  const canInviteDesigners = currentUser.role === "community_manager" && !!currentCM && currentCM.userId === currentUser.id;

  const handleSendCMInvitations = () => {
    selectedCMs.forEach(toUserId => {
      sendInvitation({ campaignId, fromUserId: currentUser.id, toUserId, role: "community_manager" });
    });
    setSelectedCMs([]);
    setInviteSent(true);
  };

  const handleSendDesignerInvitations = () => {
    selectedDesigners.forEach(toUserId => {
      sendInvitation({ campaignId, fromUserId: currentUser.id, toUserId, role: "designer" });
    });
    setSelectedDesigners([]);
    setInviteSent(true);
  };

  const statusLabel = (status: string) => {
    if (status === "pending")  return "Pendiente";
    if (status === "accepted") return "Aceptada";
    if (status === "rejected") return "Rechazada";
    if (status === "occupied") return "Ocupada";
    return status;
  };

  return (
    <div className="space-y-8">

      {/* ── Encabezado ── */}
      <div>
        <h2 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
          Equipo — {campaign.name}
        </h2>
        <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-0.5">
          {campaign.team.length} miembro{campaign.team.length !== 1 ? "s" : ""} asignado{campaign.team.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* ── Equipo actual ── */}
      {campaign.team.length > 0 && (
        <section className="space-y-3">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Equipo actual
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {campaign.team.map(member => {
              const user  = getUserById(member.userId);
              const isCM  = member.role === "community_manager";
              return (
                <div
                  key={member.userId}
                  className={`bg-white border rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)] ${
                    isCM ? "border-[#C4B8E6]" : "border-[#E0D9F0]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isCM ? "bg-[#8B7EC8]" : "bg-[#EDE8F7]"
                    }`}>
                      <span className={`text-sm font-bold font-[family-name:var(--font-ibm-mono)] ${
                        isCM ? "text-white" : "text-[#8B7EC8]"
                      }`}>{member.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2D2635]">{member.name}</p>
                      <Badge label={isCM ? "Community Manager" : "Diseñador"} variant={isCM ? "primary" : "info"} />
                    </div>
                  </div>
                  {user && (
                    <>
                      <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mb-2">{user.email}</p>
                      {user.categories.length > 0 && (
                        <div className="mt-2">
                          <p className="text-[10px] text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-1">Categorías</p>
                          <div className="flex flex-wrap gap-1">
                            {user.categories.map(cat => {
                              const isShared = campaignCategoryRefs.some(c => c.id === cat.id);
                              return (
                                <span key={cat.id} className={`text-[10px] px-1.5 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] border ${
                                  isShared
                                    ? "bg-[#EDE8F7] border-[#C4B8E6] text-[#8B7EC8]"
                                    : "bg-[#F7F4EF] border-[#E0D9F0] text-[#7B7490]"
                                }`}>{cat.name}</span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      {user.specialties.length > 0 && (
                        <div className="mt-2">
                          <p className="text-[10px] text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-1">Especialidades</p>
                          <div className="flex flex-wrap gap-1">
                            {user.specialties.map(sp => (
                              <span key={sp.id} className="text-[10px] px-1.5 py-0.5 bg-[#EDE8F7] border border-[#C4B8E6] rounded-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)]">{sp.name}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Invitar CM (solo Cliente, cuando no hay CM) ── */}
      {canInviteCMs && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                Invitar Community Manager
              </p>
              <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-0.5">
                Ordenados por categorías compartidas · Solo uno puede aceptar por campaña
              </p>
            </div>
            {selectedCMs.length > 0 && (
              <Button variant="primary" size="sm" onClick={handleSendCMInvitations}>
                Enviar {selectedCMs.length} invitación{selectedCMs.length !== 1 ? "es" : ""}
              </Button>
            )}
          </div>

          {inviteSent && (
            <p className="text-sm text-[#6FAE98] font-[family-name:var(--font-ibm-mono)]">
              ✓ Invitaciones enviadas. Los CMs recibirán una notificación.
            </p>
          )}

          {/* Invitaciones ya enviadas */}
          {cmInvitations.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {cmInvitations.map(inv => {
                const u = getUserById(inv.toUserId);
                return (
                  <span key={inv.id} className="text-sm font-[family-name:var(--font-ibm-mono)] px-2 py-1 rounded-sm border border-[#E0D9F0] bg-white text-[#7B7490]">
                    {u?.name ?? inv.toUserId} — <span className={inv.status === "occupied" ? "text-[#BE7575]" : "text-[#C4A456]"}>{statusLabel(inv.status)}</span>
                  </span>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {allCMs.map(cm => {
              const shared     = countSharedCategories(cm, campaignCategoryRefs);
              const alreadySent = cmInvitations.some(i => i.toUserId === cm.id);
              const selected   = selectedCMs.includes(cm.id);
              return (
                <button
                  key={cm.id}
                  type="button"
                  disabled={alreadySent}
                  onClick={() => setSelectedCMs(prev => prev.includes(cm.id) ? prev.filter(id => id !== cm.id) : [...prev, cm.id])}
                  className={`text-left p-4 rounded-[6px] border transition-all ${
                    alreadySent
                      ? "opacity-40 cursor-not-allowed bg-white border-[#E0D9F0]"
                      : selected
                        ? "bg-[#EDE8F7] border-[#8B7EC8] shadow-sm"
                        : "bg-white border-[#E0D9F0] hover:border-[#C4B8E6]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#2D2635]">{cm.name}</p>
                      <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">{cm.email}</p>
                    </div>
                    {shared > 0 && (
                      <span className="shrink-0 text-[10px] px-1.5 py-0.5 bg-[#8B7EC8] text-white rounded-sm font-[family-name:var(--font-ibm-mono)]">
                        {shared} coincidencia{shared !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {cm.categories.map(cat => {
                      const isShared = campaignCategoryRefs.some(c => c.id === cat.id);
                      return (
                        <span key={cat.id} className={`text-[10px] px-1.5 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] border ${
                          isShared ? "bg-[#EDE8F7] border-[#C4B8E6] text-[#8B7EC8]" : "bg-[#F7F4EF] border-[#E0D9F0] text-[#7B7490]"
                        }`}>{cat.name}</span>
                      );
                    })}
                  </div>
                  {alreadySent && (
                    <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-1.5">Invitación ya enviada</p>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Invitar Diseñadores (solo CM asignado) ── */}
      {canInviteDesigners && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                Agregar Diseñadores
              </p>
              <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-0.5">
                Ordenados por categorías compartidas · Sin límite de diseñadores por campaña
              </p>
            </div>
            {selectedDesigners.length > 0 && (
              <Button variant="primary" size="sm" onClick={handleSendDesignerInvitations}>
                Invitar {selectedDesigners.length} diseñador{selectedDesigners.length !== 1 ? "es" : ""}
              </Button>
            )}
          </div>

          {/* Invitaciones ya enviadas a diseñadores */}
          {designerInvitations.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {designerInvitations.map(inv => {
                const u = getUserById(inv.toUserId);
                return (
                  <span key={inv.id} className="text-sm font-[family-name:var(--font-ibm-mono)] px-2 py-1 rounded-sm border border-[#E0D9F0] bg-white text-[#7B7490]">
                    {u?.name ?? inv.toUserId} — <span className="text-[#6FAE98]">{statusLabel(inv.status)}</span>
                  </span>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {allDesigners.map(designer => {
              const shared      = countSharedCategories(designer, campaignCategoryRefs);
              const alreadyIn   = currentDesigners.some(m => m.userId === designer.id);
              const alreadySent = designerInvitations.some(i => i.toUserId === designer.id);
              const selected    = selectedDesigners.includes(designer.id);
              if (alreadyIn) return null;
              return (
                <button
                  key={designer.id}
                  type="button"
                  disabled={alreadySent}
                  onClick={() => setSelectedDesigners(prev => prev.includes(designer.id) ? prev.filter(id => id !== designer.id) : [...prev, designer.id])}
                  className={`text-left p-4 rounded-[6px] border transition-all ${
                    alreadySent
                      ? "opacity-40 cursor-not-allowed bg-white border-[#E0D9F0]"
                      : selected
                        ? "bg-[#EDE8F7] border-[#8B7EC8] shadow-sm"
                        : "bg-white border-[#E0D9F0] hover:border-[#C4B8E6]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#2D2635]">{designer.name}</p>
                      <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">{designer.email}</p>
                    </div>
                    {shared > 0 && (
                      <span className="shrink-0 text-[10px] px-1.5 py-0.5 bg-[#8B7EC8] text-white rounded-sm font-[family-name:var(--font-ibm-mono)]">
                        {shared} coincidencia{shared !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {designer.categories.map(cat => {
                      const isShared = campaignCategoryRefs.some(c => c.id === cat.id);
                      return (
                        <span key={cat.id} className={`text-[10px] px-1.5 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] border ${
                          isShared ? "bg-[#EDE8F7] border-[#C4B8E6] text-[#8B7EC8]" : "bg-[#F7F4EF] border-[#E0D9F0] text-[#7B7490]"
                        }`}>{cat.name}</span>
                      );
                    })}
                  </div>
                  {designer.specialties.slice(0, 2).map(sp => (
                    <span key={sp.id} className="inline-block text-[10px] px-1.5 py-0.5 mt-1 mr-1 bg-[#EDE8F7] border border-[#C4B8E6] rounded-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)]">{sp.name}</span>
                  ))}
                  {alreadySent && (
                    <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-1.5">Invitación ya enviada</p>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Mensaje para roles que solo observan */}
      {!canInviteCMs && !canInviteDesigners && campaign.team.length === 0 && (
        <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
          El equipo de esta campaña aún no está conformado.
        </p>
      )}
    </div>
  );
}
