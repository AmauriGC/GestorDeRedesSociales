"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clsx } from "clsx";
import { clearMockUser } from "@/lib/mockSession";
import { getBrandByOwner } from "@/data/mockData";
import type { User } from "@/types";

interface SidebarProps {
  user: User;
  mobileOpen: boolean;
  onClose: () => void;
}

interface NavSection {
  title?: string;
  items: NavItem[];
}

interface NavItem {
  label: string;
  href: string;
  emoji: string;
  roles: string[];
}

const BASE_NAV_SECTIONS: NavSection[] = [
  {
    items: [
      { label: "Dashboard",    href: "/dashboard",    emoji: "◈", roles: ["admin","community_manager","designer","client"] },
      { label: "Mis Campañas", href: "/my-campaigns", emoji: "◎", roles: ["community_manager","designer"] },
      { label: "Aprobaciones", href: "/approvals",    emoji: "◷", roles: ["client","admin"] },
    ],
  },
  {
    title: "Administración",
    items: [
      { label: "Usuarios",  href: "/admin/users",    emoji: "○", roles: ["admin"] },
      { label: "Roles",     href: "/admin/roles",    emoji: "◌", roles: ["admin"] },
      { label: "Catálogos", href: "/admin/catalogs", emoji: "◫", roles: ["admin"] },
      { label: "Auditoría", href: "/admin/audit-log",emoji: "◶", roles: ["admin"] },
    ],
  },
];

const ROLE_LABELS: Record<string, string> = {
  admin:             "Administrador",
  community_manager: "Community Manager",
  designer:          "Diseñador",
  client:            "Cliente",
};

export function Sidebar({ user, mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router   = useRouter();

  // Para el cliente, insertar "Mi cuenta" con su href dinámico basado en su marca
  const navSections = BASE_NAV_SECTIONS.map((section, si) => {
    if (si === 0 && user.role === "client") {
      const brand = getBrandByOwner(user.id);
      const miCuentaItem: NavItem = {
        label: "Mi cuenta",
        href: brand ? `/brands/${brand.id}` : "/dashboard",
        emoji: "◉",
        roles: ["client"],
      };
      return { ...section, items: [section.items[0], miCuentaItem, ...section.items.slice(1)] };
    }
    return section;
  });

  const visibleSections = navSections.map(s => ({
    ...s,
    items: s.items.filter(item => item.roles.includes(user.role)),
  })).filter(s => s.items.length > 0);

  const handleLogout = () => {
    clearMockUser();
    onClose();
    router.push("/login");
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#2D2635]/30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={clsx(
          "fixed top-0 left-0 h-full z-40 w-60",
          "bg-[#F0EBF8] border-r border-[#E0D9F0]",
          "flex flex-col",
          "transition-transform duration-200",
          "lg:translate-x-0 lg:static lg:z-auto",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-[#E0D9F0]">
          <div className="flex items-center gap-2">
            <span className="text-xl text-[#8B7EC8]">◈</span>
            <div>
              <p className="text-sm font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">SocialScore</p>
              <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] tracking-widest">GESTOR DIGITAL</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {visibleSections.map((section, si) => (
            <div key={si}>
              {section.title && (
                <p className="px-2 mb-2 text-[10px] tracking-[0.15em] uppercase text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] font-medium">
                  {section.title}
                </p>
              )}
              <ul className="space-y-0.5">
                {section.items.map(item => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={clsx(
                          "flex items-center gap-2.5 px-3 py-2 rounded-[4px]",
                          "text-sm transition-all duration-150",
                          active
                            ? "bg-[#8B7EC8] text-white font-medium"
                            : "text-[#4A4258] hover:bg-[#E0D9F0] hover:text-[#2D2635]",
                        )}
                      >
                        <span className={clsx("text-base", active ? "text-white" : "text-[#8B7EC8]")}>
                          {item.emoji}
                        </span>
                        <span className="font-[family-name:var(--font-sans)]">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div className="px-4 py-4 border-t border-[#E0D9F0] space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#C4B8E6] flex items-center justify-center shrink-0">
              <span className="text-sm font-semibold text-[#6B56B0] font-[family-name:var(--font-ibm-mono)]">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-[#2D2635] truncate">{user.name}</p>
              <p className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] tracking-wide truncate">
                {ROLE_LABELS[user.role] ?? user.role}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-1.5 rounded-[4px] text-sm text-[#7B7490] hover:text-[#BE7575] hover:bg-[#F5EBEB] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest transition-all"
          >
            <span className="text-sm">→</span>
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
