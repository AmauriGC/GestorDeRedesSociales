"use client";
import { useState, useMemo }  from "react";
import { useCurrentUser }     from "@/context/UserContext";
import { useCampaigns }       from "@/context/CampaignsContext";
import { ApprovalCard }       from "@/modules/approvals/components/ApprovalCard";
import { Badge }              from "@/components/ui/Badge";
import { POSTS, getBrandByOwner } from "@/data/mockData";
import type { Post }          from "@/types";

export default function ApprovalsPage() {
  const currentUser = useCurrentUser();
  const { campaigns } = useCampaigns();
  const [campaignFilter, setCampaignFilter] = useState<string>("all");

  const myBrand = currentUser.role === "client" ? getBrandByOwner(currentUser.id) : null;
  const myCampaigns = myBrand ? campaigns.filter(c => c.brandId === myBrand.id) : [];

  // Filtra posts según el rol:
  // - Cliente: solo posts de su propia marca
  // - Admin: todos los posts del sistema en estado "review"
  const initialPosts = useMemo<Post[]>(() => {
    if (currentUser.role === "client") {
      return myBrand
        ? POSTS.filter(p => p.status === "review" && p.brandId === myBrand.id)
        : [];
    }
    return POSTS.filter(p => p.status === "review");
  }, [currentUser, myBrand]);

  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const filteredByCampaign = useMemo(() => {
    if (campaignFilter === "all" || currentUser.role !== "client") return posts;
    return posts.filter(p => p.campaignId === campaignFilter);
  }, [posts, campaignFilter, currentUser.role]);

  const handleApprove = (id: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, status: "approved" as const, statusHistory: [...p.statusHistory, {
              status: "approved" as const,
              actorId: currentUser.id,
              actorName: currentUser.name,
              date: new Date().toISOString(),
            }]}
          : p
      )
    );
  };

  const handleReject = (id: string, reason: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, status: "rejected" as const, rejectionReason: reason,
              statusHistory: [...p.statusHistory, {
                status: "rejected" as const,
                actorId: currentUser.id,
                actorName: currentUser.name,
                date: new Date().toISOString(),
                notes: reason,
              }]}
          : p
      )
    );
  };

  const pending  = filteredByCampaign.filter(p => p.status === "review");
  const reviewed = filteredByCampaign.filter(p => p.status === "approved" || p.status === "rejected");

  return (
    <div className="space-y-6">
      {/* Filtro por campaña — solo para Cliente */}
      {currentUser.role === "client" && myCampaigns.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCampaignFilter("all")}
            className={`text-sm px-3 py-1 rounded-sm border font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide transition-all ${
              campaignFilter === "all"
                ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
            }`}
          >
            Todas las campañas
          </button>
          {myCampaigns.map(c => (
            <button
              key={c.id}
              onClick={() => setCampaignFilter(c.id)}
              className={`text-sm px-3 py-1 rounded-sm border font-[family-name:var(--font-ibm-mono)] transition-all max-w-48 truncate ${
                campaignFilter === c.id
                  ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                  : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {/* Summary */}
      <div className="flex items-center gap-3 flex-wrap">
        <Badge label={`${pending.length} pendiente${pending.length !== 1 ? "s" : ""}`} variant="warning" dot />
        <Badge label={`${reviewed.length} revisada${reviewed.length !== 1 ? "s" : ""}`} variant="neutral" />
        {currentUser.role === "admin" && (
          <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Vista global · todas las marcas
          </span>
        )}
      </div>

      {/* Pendientes */}
      {pending.length > 0 ? (
        <div>
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Pendientes de aprobación
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pending.map(post => (
              <ApprovalCard key={post.id} post={post} onApprove={handleApprove} onReject={handleReject} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white border border-[#E0D9F0] rounded-[6px]">
          <p className="text-3xl mb-2 text-[#C4B8E6]">✓</p>
          <p className="text-sm font-[family-name:var(--font-serif)] text-[#2D2635]">Todo al día</p>
          <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] mt-1">
            No hay publicaciones pendientes de aprobación
          </p>
        </div>
      )}

      {/* Revisadas en esta sesión */}
      {reviewed.length > 0 && (
        <div>
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Revisadas en esta sesión
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviewed.map(post => (
              <ApprovalCard key={post.id} post={post} onApprove={handleApprove} onReject={handleReject} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
