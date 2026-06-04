"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { use } from "react";
import { getBrandById, getCategoryName, SOCIAL_NETWORKS } from "@/data/mockData";
import { useCampaigns }     from "@/context/CampaignsContext";
import { useInvitations }   from "@/context/InvitationsContext";
import { Modal }            from "@/components/ui/Modal";
import { Button }           from "@/components/ui/Button";
import { Input }            from "@/components/ui/Input";
import { Select }           from "@/components/ui/Select";
import { Badge }            from "@/components/ui/Badge";
import { ConfirmDialog }    from "@/components/ui/ConfirmDialog";
import { CategoryPicker }   from "@/components/ui/CategoryPicker";
import { CampaignForm }     from "@/modules/campaigns/components/CampaignForm";
import type { BrandProfile, Campaign, BrandType, CampaignFormData, SocialNetworkCode } from "@/types";

const NETWORK_EMOJIS: Record<string, string> = {
  instagram: "📷", tiktok: "🎵", linkedin: "💼",
  facebook: "👥", x: "𝕏", youtube: "▶",
};

const QUICK_LINKS = [
  { label: "Calendario", href: "calendar", emoji: "◷" },
  { label: "Métricas",   href: "metrics",  emoji: "◈" },
  { label: "Reportes",   href: "reports",  emoji: "◶" },
];

interface ProfileEditState {
  profile: BrandProfile;
  handle: string;
  followers: string;
}


export default function BrandDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id }    = use(params);
  const brand     = getBrandById(id);
  const { campaigns, addCampaign } = useCampaigns();
  const { getSentByCampaign }      = useInvitations();

  const brandCampaigns = campaigns.filter(c => c.brandId === id);

  const [profiles,       setProfiles]       = useState<BrandProfile[]>(brand?.networks ?? []);
  const [editProfile,    setEditProfile]    = useState<ProfileEditState | null>(null);
  const [deleteProfile,  setDeleteProfile]  = useState<BrandProfile | null>(null);

  /* Editar marca */
  const [brandName,       setBrandName]       = useState(brand?.name ?? "");
  const [brandType,       setBrandType]       = useState<BrandType>(brand?.type ?? "brand");
  const [brandCategories, setBrandCategories] = useState<string[]>(brand?.categories ?? []);
  const [editBrandOpen,   setEditBrandOpen]   = useState(false);

  /* Agregar red social */
  const [addNetOpen,         setAddNetOpen]         = useState(false);
  const [newNetCode,         setNewNetCode]         = useState<SocialNetworkCode>("instagram");
  const [newNetHandle,       setNewNetHandle]       = useState("");
  const [newNetHandleErr,    setNewNetHandleErr]    = useState<string | null>(null);
  const [newNetFollowers,    setNewNetFollowers]    = useState("");
  const [newNetFollowersErr, setNewNetFollowersErr] = useState<string | null>(null);
  const [editFollowersErr,   setEditFollowersErr]   = useState<string | null>(null);

  /* Nueva campaña */
  const [campaignOpen,    setCampaignOpen]    = useState(false);
  const [newCampaignId,   setNewCampaignId]   = useState<string | null>(null);

  /* Redes disponibles para agregar — debe estar antes del early return */
  const availableNetworks = useMemo(() =>
    SOCIAL_NETWORKS.filter(n => !profiles.some(p => p.networkCode === n.code)),
    [profiles]
  );

  if (!brand) {
    return (
      <div className="text-center py-20 text-[#A89EB8]">
        <p className="text-4xl mb-3">◉</p>
        <p className="text-sm font-[family-name:var(--font-serif)]">Marca no encontrada</p>
      </div>
    );
  }

  const openEditProfile = (p: BrandProfile) => {
    setEditProfile({ profile: p, handle: p.handle, followers: p.followers.toString() });
  };

  const saveProfile = () => {
    if (!editProfile) return;
    const num = parseInt(editProfile.followers, 10);
    if (!isNaN(num) && num < 0) {
      setEditFollowersErr("El número de seguidores no puede ser negativo");
      return;
    }
    setEditFollowersErr(null);
    setProfiles(prev => prev.map(p =>
      p.id === editProfile.profile.id
        ? { ...p, handle: editProfile.handle, followers: isNaN(num) ? p.followers : num }
        : p
    ));
    setEditProfile(null);
  };

  const handleDeleteProfile = () => {
    if (!deleteProfile) return;
    setProfiles(prev => prev.filter(p => p.id !== deleteProfile.id));
    setDeleteProfile(null);
  };

  const handleAddNetwork = () => {
    const followersNum = parseInt(newNetFollowers, 10);
    if (!isNaN(followersNum) && followersNum < 0) {
      setNewNetFollowersErr("El número de seguidores no puede ser negativo");
      return;
    }
    setNewNetFollowersErr(null);
    const newProfile: BrandProfile = {
      id:          `bp-${Date.now()}`,
      brandId:     id,
      networkCode: newNetCode,
      handle:      newNetHandle,
      followers:   isNaN(followersNum) ? 0 : followersNum,
    };
    setProfiles(prev => [...prev, newProfile]);
    setAddNetOpen(false);
    setNewNetHandle(""); setNewNetFollowers("");
  };

  const handleSaveBrand = () => {
    setBrandName(brandName.trim() || brand.name);
    setEditBrandOpen(false);
  };

  const handleCreateCampaign = (data: CampaignFormData) => {
    const newId = `c-${Date.now()}`;
    const newCampaign: Campaign = {
      id:          newId,
      brandId:     id,
      name:        data.name,
      objective:   data.objective,
      categories:  data.categories,
      startDate:   data.startDate,
      endDate:     data.endDate,
      team:        [],
      postsCount:  0,
      status:      "active",
    };
    addCampaign(newCampaign);
    setNewCampaignId(newId);
    setCampaignOpen(false);
  };

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="bg-white border border-[#E0D9F0] rounded-[6px] p-5 shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#EDE8F7] border border-[#E0D9F0] rounded-[6px] flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-[#8B7EC8] font-[family-name:var(--font-serif)]">
                {brandName.charAt(0)}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">
                  {brandName}
                </h2>
                <button
                  onClick={() => setEditBrandOpen(true)}
                  className="text-sm text-[#A89EB8] hover:text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] transition-colors"
                >
                  Editar
                </button>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Badge label={brandType === "brand" ? "Marca" : "Perfil"} variant="neutral" />
                <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                  Creada el {brand.createdAt.slice(0, 10)}
                </span>
              </div>
            </div>
          </div>

          {/* Accesos rápidos */}
          <div className="flex flex-wrap gap-2">
            {QUICK_LINKS.map(ql => (
              <Link
                key={ql.href}
                href={`/brands/${id}/${ql.href}`}
                className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-[#E0D9F0] rounded-[4px] text-[#7B7490] hover:bg-[#EDE8F7] hover:border-[#C4B8E6] hover:text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-all"
              >
                <span>{ql.emoji}</span> {ql.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Categorías */}
        {brandCategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[#F0EBF8]">
            {brandCategories.map(cId => (
              <span
                key={cId}
                className="text-sm px-2 py-0.5 bg-[#F7F4EF] border border-[#E0D9F0] rounded-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]"
              >
                {getCategoryName(cId)}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Redes sociales ── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Redes sociales — {profiles.length}
          </p>
          {availableNetworks.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setAddNetOpen(true)}>
              + Agregar red
            </Button>
          )}
        </div>
        {profiles.length === 0 ? (
          <div className="text-center py-8 bg-white border border-[#E0D9F0] rounded-[6px] text-[#A89EB8]">
            <p className="text-sm font-[family-name:var(--font-serif)]">Sin redes sociales configuradas</p>
            <Button variant="ghost" size="sm" className="mt-3" onClick={() => setAddNetOpen(true)}>
              + Agregar red social
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {profiles.map(bp => (
              <div
                key={bp.id}
                className="bg-white border border-[#E0D9F0] rounded-[6px] p-4 shadow-[0_1px_4px_rgba(139,126,200,0.08)]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{NETWORK_EMOJIS[bp.networkCode] ?? "🌐"}</span>
                  <span className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                    {bp.networkCode}
                  </span>
                </div>
                <p className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] mb-0.5">
                  {bp.handle || "—"}
                </p>
                <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                  {bp.followers.toLocaleString("es-MX")} seguidores
                </p>
                <div className="flex gap-2 mt-3 pt-3 border-t border-[#F0EBF8]">
                  <button
                    onClick={() => openEditProfile(bp)}
                    className="flex-1 text-center text-sm py-1 border border-[#E0D9F0] rounded-[4px] text-[#8B7EC8] hover:bg-[#EDE8F7] hover:border-[#C4B8E6] transition-all font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => setDeleteProfile(bp)}
                    className="flex-1 text-center text-sm py-1 border border-[#E0D9F0] rounded-[4px] text-[#A89EB8] hover:bg-[#F5EBEB] hover:text-[#BE7575] hover:border-[#BE7575]/30 transition-all font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Campañas ── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Campañas — {brandCampaigns.length}
          </p>
          <Button variant="primary" size="sm" onClick={() => { setCampaignOpen(true); setNewCampaignId(null); }}>
            + Nueva campaña
          </Button>
        </div>

        {/* Banner de campaña recién creada */}
        {newCampaignId && (
          <div className="mb-3 bg-[#E8F5EF] border border-[#6FAE98] rounded-[6px] px-4 py-3 flex items-center justify-between gap-3">
            <p className="text-sm text-[#2D2635] font-[family-name:var(--font-ibm-mono)]">
              ✓ Campaña creada. Ahora arma tu equipo invitando a un Community Manager.
            </p>
            <Link
              href={`/brands/${id}/campaigns/${newCampaignId}/team`}
              className="shrink-0 text-sm px-3 py-1.5 bg-[#6FAE98] text-white rounded-[4px] font-[family-name:var(--font-ibm-mono)] hover:bg-[#5A9A84] transition-colors"
            >
              Armar equipo →
            </Link>
          </div>
        )}

        {brandCampaigns.length > 0 ? (
          <div className="space-y-2">
            {brandCampaigns.map(c => {
              const statusColor = c.status === "active" ? "#6FAE98" : c.status === "paused" ? "#C4A456" : "#A89EB8";
              const statusLabel = c.status === "active" ? "Activa" : c.status === "paused" ? "Pausada" : "Finalizada";
              const hasCM       = c.team.some(m => m.role === "community_manager");
              const invitations = getSentByCampaign(c.id).filter(i => i.role === "community_manager");
              const pendingInvs = invitations.filter(i => i.status === "pending").length;

              return (
                <div
                  key={c.id}
                  className="bg-white border border-[#E0D9F0] rounded-[6px] px-5 py-3.5 flex items-center justify-between gap-3 hover:border-[#C4B8E6] transition-all"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#2D2635] truncate">{c.name}</p>
                    <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                      <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                        {c.startDate} → {c.endDate} · {c.postsCount} publicaciones
                      </p>
                      {/* Estado del CM */}
                      {hasCM ? (
                        <span className="text-[10px] text-[#6FAE98] font-[family-name:var(--font-ibm-mono)]">
                          ✓ CM asignado
                        </span>
                      ) : pendingInvs > 0 ? (
                        <span className="text-[10px] text-[#C4A456] font-[family-name:var(--font-ibm-mono)]">
                          ⏳ {pendingInvs} invitación{pendingInvs !== 1 ? "es" : ""} pendiente{pendingInvs !== 1 ? "s" : ""}
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">
                          Sin CM asignado
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide font-semibold"
                      style={{ color: statusColor, backgroundColor: `${statusColor}18` }}
                    >
                      {statusLabel}
                    </span>
                    <Link
                      href={`/brands/${id}/campaigns/${c.id}/team`}
                      className="text-sm text-[#8B7EC8] hover:text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-colors"
                    >
                      Equipo →
                    </Link>
                    <Link
                      href={`/brands/${id}/campaigns/${c.id}/posts`}
                      className="text-sm text-[#A89EB8] hover:text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-colors"
                    >
                      Posts →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-10 bg-white border border-[#E0D9F0] rounded-[6px] text-[#A89EB8]">
            <p className="text-2xl mb-2">◎</p>
            <p className="text-sm font-[family-name:var(--font-serif)]">Sin campañas registradas</p>
            <p className="text-sm font-[family-name:var(--font-ibm-mono)] mt-1">
              Crea tu primera campaña para comenzar a gestionar tu presencia digital
            </p>
          </div>
        )}
      </div>

      {/* ── Modal: Nueva campaña ── */}
      <Modal open={campaignOpen} onClose={() => setCampaignOpen(false)} title="Nueva campaña" size="md">
        <CampaignForm
          onSubmit={handleCreateCampaign}
          onCancel={() => setCampaignOpen(false)}
        />
      </Modal>

      {/* ── Modal: Editar marca ── */}
      <Modal open={editBrandOpen} onClose={() => setEditBrandOpen(false)} title="Editar marca" size="md">
        <div className="space-y-4">
          <Input
            label="Nombre de la marca"
            type="text"
            value={brandName}
            onChange={e => setBrandName(e.target.value)}
            placeholder={brand.name}
            autoFocus
          />
          <Select
            label="Tipo"
            value={brandType}
            onChange={e => setBrandType(e.target.value as BrandType)}
            options={[
              { value: "brand",   label: "Marca / Empresa" },
              { value: "profile", label: "Perfil Personal" },
            ]}
          />
          <CategoryPicker selected={brandCategories} onChange={setBrandCategories} />
          <div className="flex gap-2 pt-1">
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleSaveBrand}
              disabled={brandName.trim().length < 2}
            >
              Guardar cambios
            </Button>
            <Button variant="ghost" onClick={() => setEditBrandOpen(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      </Modal>

      {/* ── Modal: Agregar red social ── */}
      <Modal open={addNetOpen} onClose={() => setAddNetOpen(false)} title="Agregar red social" size="sm">
        <div className="space-y-4">
          {availableNetworks.length === 0 ? (
            <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
              Ya tienes todas las redes sociales disponibles configuradas.
            </p>
          ) : (
            <>
              <div>
                <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
                  Red social
                </p>
                <div className="flex flex-wrap gap-2">
                  {availableNetworks.map(net => (
                    <button
                      key={net.code}
                      type="button"
                      onClick={() => setNewNetCode(net.code as SocialNetworkCode)}
                      className={`text-sm px-3 py-1 rounded-sm border transition-all font-[family-name:var(--font-ibm-mono)] ${
                        newNetCode === net.code
                          ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                          : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
                      }`}
                    >
                      {net.name}
                    </button>
                  ))}
                </div>
              </div>
              <Input
                label="Handle (@usuario)"
                type="text"
                value={newNetHandle}
                onChange={e => {
                  setNewNetHandle(e.target.value);
                  setNewNetHandleErr(!e.target.value.trim() ? "El handle es requerido" : null);
                }}
                error={newNetHandleErr}
                placeholder="@mi_marca"
              />
              <Input
                label="Seguidores actuales"
                type="number"
                min="0"
                value={newNetFollowers}
                onChange={e => { setNewNetFollowers(e.target.value); setNewNetFollowersErr(null); }}
                placeholder="0"
                error={newNetFollowersErr}
              />
              <div className="flex gap-2 pt-1">
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={handleAddNetwork}
                  disabled={!newNetHandle.trim() || !!newNetHandleErr || !!newNetFollowersErr}
                >
                  Agregar red
                </Button>
                <Button variant="ghost" onClick={() => setAddNetOpen(false)}>
                  Cancelar
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>

      {/* ── Modal: Editar perfil de red ── */}
      <Modal
        open={!!editProfile}
        onClose={() => setEditProfile(null)}
        title={`Editar ${editProfile?.profile.networkCode ?? ""}`}
        size="sm"
      >
        {editProfile && (
          <div className="space-y-4">
            <Input
              label="Handle"
              type="text"
              value={editProfile.handle}
              onChange={e => setEditProfile(p => p ? { ...p, handle: e.target.value } : null)}
              placeholder="@handle"
            />
            <Input
              label="Seguidores"
              type="number"
              min="0"
              value={editProfile.followers}
              onChange={e => {
                setEditProfile(p => p ? { ...p, followers: e.target.value } : null);
                const n = parseInt(e.target.value, 10);
                setEditFollowersErr(!isNaN(n) && n < 0 ? "No puede ser negativo" : null);
              }}
              placeholder="0"
              error={editFollowersErr}
            />
            <div className="flex gap-2 pt-1">
              <Button
                variant="primary"
                className="flex-1"
                onClick={saveProfile}
                disabled={!editProfile.handle.trim() || !!editFollowersErr}
              >
                Guardar cambios
              </Button>
              <Button variant="ghost" onClick={() => setEditProfile(null)}>
                Cancelar
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── ConfirmDialog: eliminar red social ── */}
      <ConfirmDialog
        open={!!deleteProfile}
        title="Eliminar red social"
        message={`¿Deseas quitar ${deleteProfile?.networkCode ?? ""} (${deleteProfile?.handle || "sin handle"}) de esta marca? Las publicaciones asociadas no se eliminarán.`}
        confirmLabel="Eliminar red"
        onConfirm={handleDeleteProfile}
        onCancel={() => setDeleteProfile(null)}
      />
    </div>
  );
}
