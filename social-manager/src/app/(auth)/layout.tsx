export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F4EF] flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-2/5 bg-[#F0EBF8] border-r border-[#E0D9F0] flex-col justify-between p-10">
        <div>
          <div className="flex items-center gap-2 mb-12">
            <span className="text-2xl text-[#8B7EC8]">◈</span>
            <span className="text-lg font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">
              SocialScore
            </span>
          </div>
          <h2 className="text-3xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)] leading-snug mb-4">
            Gestiona tu presencia<br />digital con claridad.
          </h2>
          <p className="text-sm text-[#7B7490] leading-relaxed">
            Publicaciones, campañas, aprobaciones y métricas en un solo lugar.
            Mide la salud de tu marca con el Score Digital.
          </p>
        </div>

        {/* Features list */}
        <div className="space-y-3">
          {[
            { icon: "◉", text: "Flujo de aprobación de contenido" },
            { icon: "◎", text: "Score digital en tiempo real" },
            { icon: "◷", text: "Calendario de publicaciones" },
            { icon: "◈", text: "Métricas simuladas por red social" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <span className="text-[#C4B8E6]">{icon}</span>
              <span className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">{text}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)] tracking-widest">
          SOCIALSCORE v1.0 — GESTOR DE REDES Y PUNTUACIÓN DIGITAL
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <span className="text-xl text-[#8B7EC8]">◈</span>
            <span className="text-base font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">
              SocialScore
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
