"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PostStatusBadge } from "@/modules/posts/components/PostStatusBadge";
import type { Post } from "@/types";

const NETWORK_COLORS: Record<string, string> = {
  instagram: "#C13584",
  tiktok:    "#010101",
  linkedin:  "#0A66C2",
  facebook:  "#1877F2",
  x:         "#14171A",
  youtube:   "#FF0000",
};

interface PostCardProps {
  post: Post;
  onApprove?: (id: string) => void;
  onReject?:  (id: string) => void;
  showActions?: boolean;
}

export function PostCard({ post, onApprove, onReject, showActions = false }: PostCardProps) {
  const [expanded, setExpanded] = useState(false);
  const netColor = NETWORK_COLORS[post.networkCode] ?? "#8B7EC8";

  return (
    <Card className="hover:border-[#C4B8E6] transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span
            className="text-sm font-semibold px-2 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] tracking-widest uppercase border"
            style={{ color: netColor, borderColor: `${netColor}40`, backgroundColor: `${netColor}12` }}
          >
            {post.networkCode}
          </span>
          <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
            {post.createdAt.slice(0, 10)}
          </span>
        </div>
        <PostStatusBadge status={post.status} />
      </div>

      {/* Content */}
      <p
        className={`text-sm text-[#2D2635] leading-relaxed ${!expanded ? "line-clamp-3" : ""}`}
        onClick={() => setExpanded(v => !v)}
      >
        {post.content}
      </p>
      {post.content.length > 120 && (
        <button
          onClick={() => setExpanded(v => !v)}
          className="text-sm text-[#8B7EC8] mt-1 font-[family-name:var(--font-ibm-mono)] hover:text-[#6B56B0]"
        >
          {expanded ? "VER MENOS" : "VER MÁS"}
        </button>
      )}

      {/* Rejection reason */}
      {post.status === "rejected" && post.rejectionReason && (
        <div className="mt-3 p-2.5 bg-[#F5EBEB] border border-[#BE7575]/30 rounded-[4px]">
          <p className="text-sm font-medium text-[#9E5555] font-[family-name:var(--font-ibm-mono)] uppercase tracking-wide mb-1">
            Motivo de rechazo
          </p>
          <p className="text-sm text-[#7B7490]">{post.rejectionReason}</p>
        </div>
      )}

      {/* Scheduled / published date */}
      {post.scheduledAt && (
        <p className="mt-2 text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
          ◷ Programado: {new Date(post.scheduledAt).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" })}
        </p>
      )}
      {post.publishedAt && (
        <p className="mt-2 text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
          ✓ Publicado: {new Date(post.publishedAt).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" })}
        </p>
      )}

      {/* Actions for approvals */}
      {showActions && post.status === "review" && (
        <div className="flex gap-2 mt-4 pt-3 border-t border-[#E0D9F0]">
          <Button variant="primary" size="sm" onClick={() => onApprove?.(post.id)} className="flex-1">
            ✓ Aprobar
          </Button>
          <Button variant="danger" size="sm" onClick={() => onReject?.(post.id)} className="flex-1">
            ✕ Rechazar
          </Button>
        </div>
      )}
    </Card>
  );
}
