"use client";
import { useState, use }  from "react";
import { useCurrentUser } from "@/context/UserContext";
import { PostCard }    from "@/modules/posts/components/PostCard";
import { PostForm }    from "@/modules/posts/components/PostForm";
import { Modal }       from "@/components/ui/Modal";
import { Button }      from "@/components/ui/Button";
import { Badge }       from "@/components/ui/Badge";
import { getPostsByCampaign, getCampaignById } from "@/data/mockData";
import type { PostStatus } from "@/types";

const ALL_FILTERS: { label: string; value: PostStatus | "all" }[] = [
  { label: "Todas",      value: "all"       },
  { label: "Borrador",   value: "draft"     },
  { label: "Revisión",   value: "review"    },
  { label: "Aprobado",   value: "approved"  },
  { label: "Rechazado",  value: "rejected"  },
  { label: "Programado", value: "scheduled" },
  { label: "Publicado",  value: "published" },
];

const DESIGNER_FILTERS: (PostStatus | "all")[] = ["all", "draft", "review"];

export default function CampaignPostsPage({ params }: { params: Promise<{ id: string; campaignId: string }> }) {
  const { id, campaignId } = use(params);
  const currentUser = useCurrentUser();
  const campaign    = getCampaignById(campaignId);
  const allPosts    = getPostsByCampaign(campaignId);

  const [filter,    setFilter]    = useState<PostStatus | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);

  const isDesigner = currentUser.role === "designer";
  const canCreate  = ["admin", "community_manager", "designer"].includes(currentUser.role);

  // El diseñador solo ve sus propios borradores/en revisión
  const visiblePosts = isDesigner
    ? allPosts.filter(p => p.createdBy === currentUser.id && (p.status === "draft" || p.status === "review"))
    : allPosts;

  const availableFilters = isDesigner
    ? ALL_FILTERS.filter(f => DESIGNER_FILTERS.includes(f.value))
    : ALL_FILTERS;

  const filtered = filter === "all"
    ? visiblePosts
    : visiblePosts.filter(p => p.status === filter);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
            {campaign?.name ?? campaignId}
          </h2>
          <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-0.5">
            {isDesigner
              ? `${visiblePosts.length} publicación${visiblePosts.length !== 1 ? "es" : ""} mías`
              : `${allPosts.length} publicación${allPosts.length !== 1 ? "es" : ""}`}
          </p>
        </div>
        {canCreate && (
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            + Nueva publicación
          </Button>
        )}
      </div>

      {/* Aviso para roles de solo lectura */}
      {!canCreate && (
        <Badge label="Solo lectura — no puedes crear publicaciones en esta campaña" variant="neutral" />
      )}

      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {availableFilters.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-sm px-3 py-1 rounded-sm border font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-all ${
              filter === f.value
                ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
            }`}
          >
            {f.label}
            {f.value !== "all" && (
              <span className="ml-1 opacity-70">
                ({visiblePosts.filter(p => p.status === f.value).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Posts grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-[#E0D9F0] rounded-[6px] text-[#A89EB8]">
          <p className="text-2xl mb-2">◎</p>
          <p className="text-sm font-[family-name:var(--font-serif)]">
            {isDesigner ? "No tienes publicaciones en este filtro" : "Sin publicaciones en este filtro"}
          </p>
        </div>
      )}

      {/* Modal crear post */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nueva publicación" size="md">
        <PostForm
          brandId={id}
          onSubmit={() => setModalOpen(false)}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
