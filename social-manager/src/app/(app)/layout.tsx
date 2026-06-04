"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sidebar }           from "@/components/ui/Sidebar";
import { Topbar }            from "@/components/ui/Topbar";
import { NotificationBell } from "@/components/ui/NotificationBell";
import { UserProvider, useCurrentUser } from "@/context/UserContext";
import { InvitationsProvider } from "@/context/InvitationsContext";
import { CampaignsProvider }  from "@/context/CampaignsContext";

const PAGE_TITLES: Record<string, { title: string; subtitle?: string }> = {
  "/dashboard":         { title: "Dashboard",           subtitle: "Resumen general de la plataforma" },
  "/brands":            { title: "Marcas",               subtitle: "Tus marcas y perfiles registrados" },
  "/approvals":         { title: "Aprobaciones",         subtitle: "Publicaciones pendientes de revisión" },
  "/my-campaigns":      { title: "Mis Campañas",         subtitle: "Campañas activas donde participas" },
  "/admin/users":       { title: "Usuarios",             subtitle: "Gestión de usuarios del sistema" },
  "/admin/roles":       { title: "Roles y Privilegios",  subtitle: "Configuración dinámica de RBAC" },
  "/admin/catalogs":    { title: "Catálogos",            subtitle: "Redes, categorías y especialidades" },
  "/admin/audit-log":   { title: "Auditoría",            subtitle: "Log completo de cambios del sistema" },
};

function AppLayoutInner({ children }: { children: React.ReactNode }) {
  const user = useCurrentUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const pageInfo = Object.entries(PAGE_TITLES).find(([key]) =>
    pathname === key || pathname.startsWith(key + "/")
  )?.[1] ?? { title: "SocialScore" };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F4EF]">
      <Sidebar
        user={user}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          onMenuToggle={() => setSidebarOpen(v => !v)}
          actions={<NotificationBell />}
        />
        <main className="flex-1 overflow-y-auto p-5 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <CampaignsProvider>
        <InvitationsProvider>
          <AppLayoutInner>{children}</AppLayoutInner>
        </InvitationsProvider>
      </CampaignsProvider>
    </UserProvider>
  );
}
