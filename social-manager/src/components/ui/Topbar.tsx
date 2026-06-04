"use client";

interface TopbarProps {
  title: string;
  subtitle?: string;
  onMenuToggle: () => void;
  actions?: React.ReactNode;
}

export function Topbar({ title, subtitle, onMenuToggle, actions }: TopbarProps) {
  return (
    <header className="h-14 bg-white border-b border-[#E0D9F0] flex items-center justify-between px-5 shrink-0">
      <div className="flex items-center gap-3">
        {/* Hamburger mobile */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-1.5 text-[#7B7490] hover:text-[#8B7EC8] transition-colors"
          aria-label="Abrir menú"
        >
          <span className="block w-4 h-0.5 bg-current mb-1" />
          <span className="block w-4 h-0.5 bg-current mb-1" />
          <span className="block w-4 h-0.5 bg-current" />
        </button>
        <div>
          <h1 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}
