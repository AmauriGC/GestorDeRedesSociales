"use client";
import { useState } from "react";
import { ROLES, PRIVILEGES } from "@/data/mockData";
import { Button } from "@/components/ui/Button";
import type { Role } from "@/types";

export default function AdminRolesPage() {
  const [roles,    setRoles]    = useState<Role[]>(ROLES.map(r => ({ ...r, privileges: [...r.privileges] })));
  const [editMode, setEditMode] = useState(false);
  const [saved,    setSaved]    = useState(false);
  const [draft,    setDraft]    = useState<Role[]>([]);

  const moduleGroups = [...new Set(PRIVILEGES.map(p => p.module))];

  const enterEdit = () => {
    setDraft(roles.map(r => ({ ...r, privileges: [...r.privileges] })));
    setEditMode(true);
    setSaved(false);
  };

  const cancelEdit = () => {
    setDraft([]);
    setEditMode(false);
  };

  const saveEdit = () => {
    setRoles(draft);
    setDraft([]);
    setEditMode(false);
    setSaved(true);
  };

  const togglePrivilege = (roleId: string, privCode: string, isAdmin: boolean) => {
    if (isAdmin) return;
    setDraft(prev => prev.map(r => {
      if (r.id !== roleId) return r;
      const has = r.privileges.includes(privCode);
      return {
        ...r,
        privileges: has
          ? r.privileges.filter(p => p !== privCode)
          : [...r.privileges, privCode],
      };
    }));
  };

  const activeRoles = editMode ? draft : roles;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
          {roles.length} roles · {PRIVILEGES.length} privilegios
        </p>
        <div className="flex items-center gap-2">
          {saved && !editMode && (
            <span className="text-sm text-[#6FAE98] font-[family-name:var(--font-ibm-mono)]">
              ✓ Cambios guardados
            </span>
          )}
          {editMode ? (
            <>
              <Button variant="ghost" size="sm" onClick={cancelEdit}>Cancelar</Button>
              <Button variant="primary" size="sm" onClick={saveEdit}>Guardar cambios</Button>
            </>
          ) : (
            <Button variant="ghost" size="sm" onClick={enterEdit}>Editar privilegios</Button>
          )}
        </div>
      </div>

      {editMode && (
        <div className="bg-[#FFF8EC] border border-[#C4A456] rounded-[6px] px-4 py-3">
          <p className="text-sm text-[#2D2635] font-[family-name:var(--font-ibm-mono)]">
            <span className="font-bold text-[#C4A456]">Modo edición activo.</span>{" "}
            Haz click en las celdas para activar o desactivar privilegios. El rol Administrador siempre tiene todos los permisos.
          </p>
        </div>
      )}

      {/* Privilege matrix */}
      <div className="bg-white border border-[#E0D9F0] rounded-[6px] overflow-hidden shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
        <div className="px-5 py-3 border-b border-[#E0D9F0] bg-[#F7F4EF]">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Matriz de privilegios por rol
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E0D9F0]">
                <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest min-w-48">
                  Privilegio
                </th>
                {activeRoles.map(r => (
                  <th key={r.id} className="px-4 py-3 text-center text-[10px] font-semibold text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
                    {r.name}
                    {editMode && (
                      <p className="text-[8px] text-[#C4B8E6] mt-0.5 font-normal">
                        {r.privileges.length} permisos
                      </p>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {moduleGroups.map(module => {
                const modulePrivs = PRIVILEGES.filter(p => p.module === module);
                return [
                  <tr key={`header-${module}`} className="bg-[#F7F4EF]">
                    <td
                      colSpan={activeRoles.length + 1}
                      className="px-4 py-2 text-[10px] font-bold text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest"
                    >
                      {module}
                    </td>
                  </tr>,
                  ...modulePrivs.map(priv => (
                    <tr key={priv.code} className="divide-y divide-[#F0EBF8] hover:bg-[#FAF8FC] transition-colors">
                      <td className="px-4 py-2.5 text-[#2D2635]">{priv.name}</td>
                      {activeRoles.map(role => {
                        const has     = role.privileges.includes(priv.code);
                        const isAdmin = role.code === "admin";
                        return (
                          <td key={role.id} className="px-4 py-2.5 text-center">
                            {editMode ? (
                              <button
                                type="button"
                                disabled={isAdmin}
                                onClick={() => togglePrivilege(role.id, priv.code, isAdmin)}
                                title={isAdmin ? "El Admin siempre tiene todos los privilegios" : undefined}
                                className={`w-6 h-6 rounded-sm border-2 flex items-center justify-center mx-auto transition-all ${
                                  isAdmin
                                    ? "bg-[#8B7EC8] border-[#8B7EC8] cursor-not-allowed opacity-60"
                                    : has
                                      ? "bg-[#6FAE98] border-[#6FAE98] hover:bg-[#5A9A84] hover:border-[#5A9A84]"
                                      : "bg-white border-[#E0D9F0] hover:border-[#C4B8E6]"
                                }`}
                              >
                                {has && (
                                  <span className="text-white text-sm font-bold leading-none">✓</span>
                                )}
                              </button>
                            ) : (
                              <span className={has ? "text-[#6FAE98] text-sm" : "text-[#E0D9F0] text-sm"}>
                                {has ? "✓" : "—"}
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  )),
                ];
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)] tracking-widest">
        RBAC DINÁMICO — Los privilegios pueden modificarse en cualquier momento sin redeploy.
      </p>
    </div>
  );
}
