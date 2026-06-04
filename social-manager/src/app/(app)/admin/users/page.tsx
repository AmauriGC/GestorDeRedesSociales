"use client";
import { useState, useMemo } from "react";
import { UserTable }     from "@/modules/admin/components/UserTable";
import { UserForm }      from "@/modules/admin/components/UserForm";
import { Modal }         from "@/components/ui/Modal";
import { Button }        from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { USERS, ROLES, CATEGORIES, SPECIALTIES } from "@/data/mockData";
import type { User, UserRole, UserFormData } from "@/types";

const ITEMS_PER_PAGE = 5;
type FilterRole = UserRole | "all";

const ROLE_FILTERS: { label: string; value: FilterRole }[] = [
  { label: "Todos",             value: "all"               },
  { label: "Admin",             value: "admin"             },
  { label: "Community Manager", value: "community_manager" },
  { label: "Diseñador",         value: "designer"          },
  { label: "Cliente",           value: "client"            },
];

export default function AdminUsersPage() {
  const [users,        setUsers]        = useState<User[]>([...USERS]);
  const [search,       setSearch]       = useState("");
  const [filterRole,   setFilterRole]   = useState<FilterRole>("all");
  const [page,         setPage]         = useState(1);
  const [createOpen,   setCreateOpen]   = useState(false);
  const [editTarget,   setEditTarget]   = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [reactivateTarget, setReactivateTarget] = useState<User | null>(null);

  const filtered = useMemo(() => {
    let result = filterRole === "all" ? users : users.filter(u => u.role === filterRole);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }
    return result;
  }, [users, filterRole, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage   = Math.min(page, totalPages);
  const paginated  = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const changeFilter = (r: FilterRole) => { setFilterRole(r); setPage(1); };
  const changeSearch = (v: string) => { setSearch(v); setPage(1); };

  const handleCreate = (data: UserFormData) => {
    const newUser: User = {
      id:   `u-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      categories:  data.categories.map(id => ({ id, name: CATEGORIES.find(c => c.id === id)?.name ?? id })),
      specialties: data.specialties.map(id => ({ id, name: SPECIALTIES.find(s => s.id === id)?.name ?? id })),
      createdAt:   new Date().toISOString().slice(0, 10),
      deletedAt:   null,
    };
    setUsers(prev => [newUser, ...prev]);
    setCreateOpen(false);
  };

  const handleEdit = (data: UserFormData) => {
    if (!editTarget) return;
    setUsers(prev => prev.map(u =>
      u.id === editTarget.id ? {
        ...u,
        name:        data.name,
        email:       data.email,
        role:        data.role,
        categories:  data.categories.map(id => ({ id, name: CATEGORIES.find(c => c.id === id)?.name ?? id })),
        specialties: data.specialties.map(id => ({ id, name: SPECIALTIES.find(s => s.id === id)?.name ?? id })),
      } : u
    ));
    setEditTarget(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setUsers(prev => prev.map(u =>
      u.id === deleteTarget.id ? { ...u, deletedAt: new Date().toISOString() } : u
    ));
    setDeleteTarget(null);
  };

  const handleReactivate = () => {
    if (!reactivateTarget) return;
    setUsers(prev => prev.map(u =>
      u.id === reactivateTarget.id ? { ...u, deletedAt: null } : u
    ));
    setReactivateTarget(null);
  };

  return (
    <div className="space-y-5">
      {/* Chips de resumen por rol */}
      <div className="flex items-center gap-3 flex-wrap">
        {ROLES.map(role => {
          const count = users.filter(u => u.role === role.code && !u.deletedAt).length;
          return (
            <div
              key={role.id}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#E0D9F0] rounded-[4px] shadow-[0_1px_2px_rgba(139,126,200,0.08)]"
            >
              <span className="text-sm font-medium text-[#2D2635]">{role.name}</span>
              <span className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] font-bold ml-1">{count}</span>
            </div>
          );
        })}
        <Button variant="primary" size="sm" className="ml-auto" onClick={() => setCreateOpen(true)}>
          + Nuevo usuario
        </Button>
      </div>

      {/* Buscador */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A89EB8] text-sm font-[family-name:var(--font-ibm-mono)]">⌕</span>
        <input
          type="text"
          value={search}
          onChange={e => changeSearch(e.target.value)}
          placeholder="Buscar por nombre o correo electrónico..."
          className="w-full pl-8 pr-4 py-2 text-sm border border-[#E0D9F0] rounded-[4px] bg-white text-[#2D2635] placeholder:text-[#A89EB8] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15 outline-none font-[family-name:var(--font-ibm-mono)]"
        />
        {search && (
          <button
            onClick={() => changeSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A89EB8] hover:text-[#2D2635] text-sm"
          >
            ×
          </button>
        )}
      </div>

      {/* Filtros por rol */}
      <div className="flex flex-wrap gap-2">
        {ROLE_FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => changeFilter(f.value)}
            className={`text-sm px-3 py-1 rounded-sm border font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-all ${
              filterRole === f.value
                ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
            }`}
          >
            {f.label}
            <span className="ml-1 opacity-70">
              ({f.value === "all" ? users.length : users.filter(u => u.role === f.value).length})
            </span>
          </button>
        ))}
      </div>

      {/* Tabla */}
      <UserTable
        users={paginated}
        onEdit={u => setEditTarget(u)}
        onDelete={u => setDeleteTarget(u)}
        onReactivate={u => setReactivateTarget(u)}
      />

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
        Los clientes se auto-registran. Esta tabla muestra todos los usuarios del sistema.
      </p>

      {/* Modal — Crear */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Nuevo usuario" size="md">
        <UserForm onSubmit={handleCreate} onCancel={() => setCreateOpen(false)} />
      </Modal>

      {/* Modal — Editar */}
      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Editar usuario" size="md">
        {editTarget && (
          <UserForm
            initialData={editTarget}
            onSubmit={handleEdit}
            onCancel={() => setEditTarget(null)}
          />
        )}
      </Modal>

      {/* ConfirmDialog — Desactivar */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Desactivar usuario"
        message={`¿Deseas desactivar a "${deleteTarget?.name}"? La cuenta quedará inactiva pero no se eliminará permanentemente del sistema.`}
        confirmLabel="Desactivar"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* ConfirmDialog — Reactivar */}
      <ConfirmDialog
        open={!!reactivateTarget}
        title="Reactivar usuario"
        message={`¿Deseas reactivar la cuenta de "${reactivateTarget?.name}"? El usuario podrá volver a iniciar sesión y usar el sistema.`}
        confirmLabel="Reactivar"
        onConfirm={handleReactivate}
        onCancel={() => setReactivateTarget(null)}
      />
    </div>
  );
}
