"use client";
import type { User } from "@/types";
import { Badge } from "@/components/ui/Badge";

const ROLE_CONFIG: Record<string, { label: string; variant: "primary" | "success" | "info" | "neutral" }> = {
  admin:             { label: "Admin",     variant: "primary" },
  community_manager: { label: "CM",        variant: "success" },
  designer:          { label: "Diseñador", variant: "info"    },
  client:            { label: "Cliente",   variant: "neutral" },
};

const OPERATIONAL_ROLES = ["community_manager", "designer"];

interface UserTableProps {
  users:       User[];
  onEdit:      (user: User) => void;
  onDelete:    (user: User) => void;
  onReactivate: (user: User) => void;
}

export function UserTable({ users, onEdit, onDelete, onReactivate }: UserTableProps) {
  if (users.length === 0) {
    return (
      <div className="text-center py-12 bg-white border border-[#E0D9F0] rounded-[6px] text-[#A89EB8]">
        <p className="text-2xl mb-2">○</p>
        <p className="text-sm font-[family-name:var(--font-serif)]">No hay usuarios en este filtro</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#E0D9F0] bg-[#F7F4EF]">
              {["Usuario", "Correo", "Rol", "Categorías", "Especialidades", "Registro", "Estado", "Acciones"].map(h => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[10px] font-semibold tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EBF8]">
            {users.map(user => {
              const roleCfg    = ROLE_CONFIG[user.role] ?? { label: user.role, variant: "neutral" as const };
              const isInactive = !!user.deletedAt;
              const isOperational = OPERATIONAL_ROLES.includes(user.role);
              const visibleCats = user.categories.slice(0, 2);
              const extraCats  = user.categories.length - 2;
              const visibleSps = user.specialties.slice(0, 2);
              const extraSps   = user.specialties.length - 2;

              return (
                <tr
                  key={user.id}
                  className={`transition-colors ${isInactive ? "opacity-60 bg-[#FAF8FC]" : "hover:bg-[#FAF8FC]"}`}
                >
                  {/* Usuario */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-[#EDE8F7] rounded-full flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)]">
                          {user.name.charAt(0)}
                        </span>
                      </div>
                      <span className="text-sm text-[#2D2635] font-medium whitespace-nowrap">{user.name}</span>
                    </div>
                  </td>

                  {/* Correo */}
                  <td className="px-4 py-3 text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
                    {user.email}
                  </td>

                  {/* Rol */}
                  <td className="px-4 py-3">
                    <Badge label={roleCfg.label} variant={roleCfg.variant} />
                  </td>

                  {/* Categorías */}
                  <td className="px-4 py-3">
                    {isOperational && user.categories.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {visibleCats.map(c => (
                          <span key={c.id} className="text-[10px] px-1.5 py-0.5 bg-[#EDE8F7] border border-[#C4B8E6] rounded-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] whitespace-nowrap">
                            {c.name}
                          </span>
                        ))}
                        {extraCats > 0 && (
                          <span className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">+{extraCats}</span>
                        )}
                      </div>
                    ) : isOperational ? (
                      <span className="text-[10px] text-[#BE7575] font-[family-name:var(--font-ibm-mono)] font-medium">Sin categorías</span>
                    ) : (
                      <span className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">—</span>
                    )}
                  </td>

                  {/* Especialidades */}
                  <td className="px-4 py-3">
                    {isOperational && user.specialties.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {visibleSps.map(s => (
                          <span key={s.id} className="text-[10px] px-1.5 py-0.5 bg-[#E8F0F5] border border-[#9EC4E0] rounded-sm text-[#6B9EC8] font-[family-name:var(--font-ibm-mono)] whitespace-nowrap">
                            {s.name}
                          </span>
                        ))}
                        {extraSps > 0 && (
                          <span className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">+{extraSps}</span>
                        )}
                      </div>
                    ) : isOperational ? (
                      <span className="text-[10px] text-[#C4A456] font-[family-name:var(--font-ibm-mono)]">Sin especialidades</span>
                    ) : (
                      <span className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">—</span>
                    )}
                  </td>

                  {/* Registro */}
                  <td className="px-4 py-3 text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] whitespace-nowrap">
                    {user.createdAt.slice(0, 10)}
                  </td>

                  {/* Estado */}
                  <td className="px-4 py-3">
                    {isInactive ? (
                      <span className="text-[10px] px-2 py-0.5 bg-[#F0EBF8] text-[#A89EB8] border border-[#E0D9F0] rounded-sm font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide">
                        Inactivo
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 bg-[#E8F5EF] text-[#6FAE98] border border-[#6FAE98]/30 rounded-sm font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide">
                        Activo
                      </span>
                    )}
                  </td>

                  {/* Acciones */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onEdit(user)}
                        className="text-sm text-[#8B7EC8] hover:text-[#6B56B0] font-[family-name:var(--font-ibm-mono)] transition-colors"
                      >
                        Editar
                      </button>
                      {isInactive ? (
                        <button
                          onClick={() => onReactivate(user)}
                          className="text-sm text-[#6FAE98] hover:text-[#5A9A84] font-[family-name:var(--font-ibm-mono)] transition-colors"
                        >
                          Reactivar
                        </button>
                      ) : (
                        <button
                          onClick={() => onDelete(user)}
                          className="text-sm text-[#A89EB8] hover:text-[#BE7575] font-[family-name:var(--font-ibm-mono)] transition-colors"
                        >
                          Desactivar
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
