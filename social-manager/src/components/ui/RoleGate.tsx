"use client";
import { useCurrentUser } from "@/context/UserContext";
import type { UserRole } from "@/types";

interface Props {
  allowed: UserRole[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RoleGate({ allowed, children, fallback }: Props) {
  const user = useCurrentUser();
  if (!allowed.includes(user.role)) {
    return (
      <>
        {fallback ?? (
          <div className="text-center py-16 text-[#A89EB8]">
            <p className="text-3xl mb-2">⊘</p>
            <p className="text-sm font-[family-name:var(--font-serif)] text-[#2D2635]">Sin acceso</p>
            <p className="text-sm font-[family-name:var(--font-ibm-mono)] mt-1">
              Tu rol no tiene permiso para ver esta sección
            </p>
          </div>
        )}
      </>
    );
  }
  return <>{children}</>;
}
