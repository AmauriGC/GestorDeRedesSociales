"use client";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Modal }             from "@/components/ui/Modal";
import { Button }            from "@/components/ui/Button";
import { Tabs }              from "@/components/ui/Tabs";
import { ConfirmDialog }     from "@/components/ui/ConfirmDialog";
import { CatalogItemForm }   from "@/modules/admin/components/CatalogItemForm";
import { SocialNetworkForm } from "@/modules/admin/components/SocialNetworkForm";
import { CATEGORIES, SPECIALTIES, SOCIAL_NETWORKS, USERS, BRANDS } from "@/data/mockData";
import type { Category, Specialty, SocialNetwork, SocialNetworkCode, SocialNetworkFormData } from "@/types";

type ModalMode = "create" | "edit" | null;

function useCatalogState<T extends { id: string; name: string }>(initial: T[]) {
  const [items,        setItems]        = useState<T[]>([...initial]);
  const [mode,         setMode]         = useState<ModalMode>(null);
  const [editTarget,   setEditTarget]   = useState<T | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<T | null>(null);

  const openCreate = () => { setEditTarget(null); setMode("create"); };
  const openEdit   = (item: T) => { setEditTarget(item); setMode("edit"); };
  const closeModal = () => { setMode(null); setEditTarget(null); };

  return { items, setItems, mode, editTarget, deleteTarget, setDeleteTarget, openCreate, openEdit, closeModal };
}

function CatalogTable({
  label,
  items,
  columns,
  onAdd,
  onEdit,
  onDelete,
}: {
  label: string;
  items: { id: string; name: string; extra?: string; usageCount?: number; usageLabel?: string }[];
  columns?: string[];
  onAdd:    () => void;
  onEdit:   (item: { id: string; name: string; extra?: string; usageCount?: number }) => void;
  onDelete: (item: { id: string; name: string; extra?: string; usageCount?: number }) => void;
}) {
  const [search, setSearch] = useState("");
  const visible = search.trim()
    ? items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))
    : items;

  const hasUsage = items.some(i => i.usageCount !== undefined);
  const hasExtra = items.some(i => i.extra !== undefined);

  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
      <div className="px-5 py-3 border-b border-[#E0D9F0] bg-[#F7F4EF] flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xs">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#A89EB8] text-sm font-[family-name:var(--font-ibm-mono)]">⌕</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={`Buscar en ${label.toLowerCase()}...`}
            className="w-full pl-7 pr-3 py-1 text-sm border border-[#E0D9F0] rounded-[4px] bg-white text-[#2D2635] placeholder:text-[#C4B8E6] focus:border-[#8B7EC8] focus:ring-1 focus:ring-[#8B7EC8]/15 outline-none font-[family-name:var(--font-ibm-mono)]"
          />
        </div>
        <Button variant="ghost" size="sm" onClick={onAdd}>+ Agregar</Button>
      </div>

      {visible.length === 0 ? (
        <p className="px-5 py-6 text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
          {search ? "Sin resultados" : "Sin registros"}
        </p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#F0EBF8]">
              {(columns ?? ["Nombre"]).map(c => (
                <th key={c} className="px-4 py-2 text-left text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                  {c}
                </th>
              ))}
              {hasUsage && (
                <th className="px-4 py-2 text-center text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                  En uso
                </th>
              )}
              <th className="px-4 py-2 text-right text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EBF8]">
            {visible.map(item => (
              <tr key={item.id} className="hover:bg-[#FAF8FC] transition-colors">
                <td className="px-4 py-2.5 text-[#2D2635]">{item.name}</td>
                {hasExtra && (
                  <td className="px-4 py-2.5 text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                    {item.extra ?? "—"}
                  </td>
                )}
                {hasUsage && (
                  <td className="px-4 py-2.5 text-center">
                    {(item.usageCount ?? 0) > 0 ? (
                      <span className="text-[10px] px-2 py-0.5 bg-[#EDE8F7] border border-[#C4B8E6] rounded-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] font-semibold">
                        {item.usageCount} {item.usageLabel ?? "uso(s)"}
                      </span>
                    ) : (
                      <span className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">—</span>
                    )}
                  </td>
                )}
                <td className="px-4 py-2.5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(item)}
                      title="Editar"
                      className="group relative p-1.5 rounded-[4px] text-[#8B7EC8] hover:bg-[#EDE8F7] hover:text-[#6B56B0] transition-colors"
                    >
                      <Pencil size={13} strokeWidth={1.8} />
                      <span className="pointer-events-none absolute right-full mr-1.5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[3px] bg-[#2D2635] px-1.5 py-0.5 text-[10px] text-white font-[family-name:var(--font-ibm-mono)] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        Editar
                      </span>
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      title="Eliminar"
                      className="group relative p-1.5 rounded-[4px] text-[#A89EB8] hover:bg-[#FBF0F0] hover:text-[#BE7575] transition-colors"
                    >
                      <Trash2 size={13} strokeWidth={1.8} />
                      <span className="pointer-events-none absolute right-full mr-1.5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[3px] bg-[#2D2635] px-1.5 py-0.5 text-[10px] text-white font-[family-name:var(--font-ibm-mono)] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        Eliminar
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default function AdminCatalogsPage() {
  const catUsage = (catId: string) =>
    USERS.filter(u => u.categories.some(c => c.id === catId)).length;
  const spUsage  = (spId: string) =>
    USERS.filter(u => u.specialties.some(s => s.id === spId)).length;
  const netUsage = (netCode: string) =>
    BRANDS.filter(b => b.networks.some(n => n.networkCode === netCode)).length;

  /* Categorías */
  const cat = useCatalogState<Category>(CATEGORIES);
  const handleCatSubmit = (name: string) => {
    if (cat.mode === "create") {
      cat.setItems(prev => [...prev, { id: `cat-${Date.now()}`, name }]);
    } else if (cat.editTarget) {
      cat.setItems(prev => prev.map(c => c.id === cat.editTarget!.id ? { ...c, name } : c));
    }
    cat.closeModal();
  };

  /* Especialidades */
  const sp = useCatalogState<Specialty>(SPECIALTIES);
  const handleSpSubmit = (name: string) => {
    if (sp.mode === "create") {
      sp.setItems(prev => [...prev, { id: `sp-${Date.now()}`, name }]);
    } else if (sp.editTarget) {
      sp.setItems(prev => prev.map(s => s.id === sp.editTarget!.id ? { ...s, name } : s));
    }
    sp.closeModal();
  };

  /* Redes sociales */
  const net = useCatalogState<SocialNetwork>(SOCIAL_NETWORKS);
  const [netMode,         setNetMode]         = useState<ModalMode>(null);
  const [netEditTarget,   setNetEditTarget]   = useState<SocialNetwork | null>(null);
  const [netDeleteTarget, setNetDeleteTarget] = useState<SocialNetwork | null>(null);

  const handleNetSubmit = (data: SocialNetworkFormData) => {
    if (netMode === "create") {
      net.setItems(prev => [...prev, {
        id: `sn-${Date.now()}`,
        name: data.name,
        code: data.code as SocialNetworkCode,
        engagementRateBase: data.engagementRateBase,
      }]);
    } else if (netEditTarget) {
      net.setItems(prev => prev.map(n =>
        n.id === netEditTarget.id ? { ...n, name: data.name, engagementRateBase: data.engagementRateBase } : n
      ));
    }
    setNetMode(null); setNetEditTarget(null);
  };

  const tabs = [
    { key: "categorias",   label: "Categorías",    count: cat.items.length },
    { key: "especialidades", label: "Especialidades", count: sp.items.length },
    { key: "redes",        label: "Redes Sociales", count: net.items.length },
  ];

  return (
    <>
      <Tabs tabs={tabs} defaultTab="categorias">
        {active => (
          <>
            {active === "categorias" && (
              <CatalogTable
                label="categorías"
                items={cat.items.map(c => ({ id: c.id, name: c.name, usageCount: catUsage(c.id), usageLabel: "usuario(s)" }))}
                onAdd={cat.openCreate}
                onEdit={item => cat.openEdit(cat.items.find(c => c.id === item.id)!)}
                onDelete={item => cat.setDeleteTarget(cat.items.find(c => c.id === item.id)!)}
              />
            )}
            {active === "especialidades" && (
              <CatalogTable
                label="especialidades"
                items={sp.items.map(s => ({ id: s.id, name: s.name, usageCount: spUsage(s.id), usageLabel: "usuario(s)" }))}
                onAdd={sp.openCreate}
                onEdit={item => sp.openEdit(sp.items.find(s => s.id === item.id)!)}
                onDelete={item => sp.setDeleteTarget(sp.items.find(s => s.id === item.id)!)}
              />
            )}
            {active === "redes" && (
              <CatalogTable
                label="redes sociales"
                columns={["Red social", "Engagement base"]}
                items={net.items.map(n => ({ id: n.id, name: n.name, extra: `${n.engagementRateBase}%`, usageCount: netUsage(n.code), usageLabel: "marca(s)" }))}
                onAdd={() => { setNetEditTarget(null); setNetMode("create"); }}
                onEdit={item => { setNetEditTarget(net.items.find(n => n.id === item.id)!); setNetMode("edit"); }}
                onDelete={item => setNetDeleteTarget(net.items.find(n => n.id === item.id)!)}
              />
            )}
          </>
        )}
      </Tabs>

      {/* Modals — Categorías */}
      <Modal open={cat.mode !== null} onClose={cat.closeModal}
        title={cat.mode === "create" ? "Nueva categoría" : "Editar categoría"} size="sm">
        <CatalogItemForm
          key={cat.editTarget?.id ?? "create-cat"}
          initialName={cat.editTarget?.name}
          fieldLabel="Nombre de la categoría"
          onSubmit={handleCatSubmit}
          onCancel={cat.closeModal}
        />
      </Modal>
      <ConfirmDialog
        open={!!cat.deleteTarget}
        title="Eliminar categoría"
        message={(() => {
          const count = cat.deleteTarget ? catUsage(cat.deleteTarget.id) : 0;
          return count > 0
            ? `"${cat.deleteTarget?.name}" está asignada a ${count} usuario${count !== 1 ? "s" : ""}. Eliminarla no la quitará de sus perfiles pero no estará disponible para nuevas asignaciones.`
            : `¿Eliminar "${cat.deleteTarget?.name}"? No hay usuarios que la usen actualmente.`;
        })()}
        confirmLabel="Eliminar"
        onConfirm={() => { cat.setItems(prev => prev.filter(c => c.id !== cat.deleteTarget!.id)); cat.setDeleteTarget(null); }}
        onCancel={() => cat.setDeleteTarget(null)}
      />

      {/* Modals — Especialidades */}
      <Modal open={sp.mode !== null} onClose={sp.closeModal}
        title={sp.mode === "create" ? "Nueva especialidad" : "Editar especialidad"} size="sm">
        <CatalogItemForm
          key={sp.editTarget?.id ?? "create-sp"}
          initialName={sp.editTarget?.name}
          fieldLabel="Nombre de la especialidad"
          onSubmit={handleSpSubmit}
          onCancel={sp.closeModal}
        />
      </Modal>
      <ConfirmDialog
        open={!!sp.deleteTarget}
        title="Eliminar especialidad"
        message={(() => {
          const count = sp.deleteTarget ? spUsage(sp.deleteTarget.id) : 0;
          return count > 0
            ? `"${sp.deleteTarget?.name}" está asignada a ${count} usuario${count !== 1 ? "s" : ""}. Eliminarla no la quitará de sus perfiles existentes.`
            : `¿Eliminar "${sp.deleteTarget?.name}"? No hay usuarios que la usen actualmente.`;
        })()}
        confirmLabel="Eliminar"
        onConfirm={() => { sp.setItems(prev => prev.filter(s => s.id !== sp.deleteTarget!.id)); sp.setDeleteTarget(null); }}
        onCancel={() => sp.setDeleteTarget(null)}
      />

      {/* Modals — Redes Sociales */}
      <Modal open={netMode !== null} onClose={() => { setNetMode(null); setNetEditTarget(null); }}
        title={netMode === "create" ? "Nueva red social" : "Editar red social"} size="sm">
        <SocialNetworkForm
          key={netEditTarget?.id ?? "create-net"}
          initialData={netEditTarget}
          onSubmit={handleNetSubmit}
          onCancel={() => { setNetMode(null); setNetEditTarget(null); }}
        />
      </Modal>
      <ConfirmDialog
        open={!!netDeleteTarget}
        title="Eliminar red social"
        message={(() => {
          const count = netDeleteTarget ? netUsage(netDeleteTarget.code) : 0;
          return count > 0
            ? `"${netDeleteTarget?.name}" está siendo usada por ${count} marca${count !== 1 ? "s" : ""}. Las cuentas existentes seguirán en el sistema pero no se podrán agregar nuevas.`
            : `¿Eliminar "${netDeleteTarget?.name}"? No hay marcas que la usen actualmente.`;
        })()}
        confirmLabel="Eliminar"
        onConfirm={() => { net.setItems(prev => prev.filter(n => n.id !== netDeleteTarget!.id)); setNetDeleteTarget(null); }}
        onCancel={() => setNetDeleteTarget(null)}
      />
    </>
  );
}
