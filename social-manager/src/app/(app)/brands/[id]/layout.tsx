import Link from "next/link";
import { getBrandById } from "@/data/mockData";

export default async function BrandLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand  = getBrandById(id);

  return (
    <div className="space-y-5">
      {/* Breadcrumb de navegación */}
      <nav>
        <ol className="flex items-center gap-1.5">
          {/* Marcas → siempre regresa al listado */}
          <li>
            <Link
              href="/brands"
              className="flex items-center gap-1 text-sm text-[#A89EB8] hover:text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest transition-colors group"
            >
              <span className="group-hover:-translate-x-0.5 transition-transform inline-block">←</span>
              Marcas
            </Link>
          </li>

          {brand && (
            <>
              <li className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">/</li>
              {/* Nombre de marca → regresa al detalle desde sub-páginas */}
              <li>
                <Link
                  href={`/brands/${id}`}
                  className="text-sm text-[#7B7490] hover:text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest transition-colors"
                >
                  {brand.name}
                </Link>
              </li>
            </>
          )}
        </ol>
      </nav>

      {children}
    </div>
  );
}
