"use client";
import { useState } from "react";
import { Card }    from "@/components/ui/Card";
import { Button }  from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { PostStatusBadge } from "@/modules/posts/components/PostStatusBadge";
import { StatusHistory }   from "@/modules/posts/components/StatusHistory";
import { getCampaignById } from "@/data/mockData";
import type { Post } from "@/types";

const NETWORK_COLORS: Record<string, string> = {
  instagram: "#C13584", tiktok: "#010101", linkedin: "#0A66C2",
  facebook: "#1877F2", x: "#14171A", youtube: "#FF0000",
};

interface ApprovalCardProps {
  post: Post;
  onApprove: (id: string) => void;
  onReject:  (id: string, reason: string) => void;
}

export function ApprovalCard({ post, onApprove, onReject }: ApprovalCardProps) {
  const [rejectMode, setRejectMode] = useState(false);
  const [reason,     setReason]     = useState("");
  const [reasonErr,  setReasonErr]  = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const netColor   = NETWORK_COLORS[post.networkCode] ?? "#8B7EC8";
  const campaignName = post.campaignId ? getCampaignById(post.campaignId)?.name : null;

  const handleReject = () => {
    if (!reason.trim()) { setReasonErr("El motivo es obligatorio para rechazar"); return; }
    if (reason.trim().length < 10) { setReasonErr("Describe el motivo con más detalle (mín. 10 caracteres)"); return; }
    onReject(post.id, reason);
    setRejectMode(false);
    setReason("");
  };

  return (
    <Card className="border-l-2 border-l-[#C4A456]">
      {/* Header */}
      <div className="flex items-start justify-between mb-3 gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {campaignName && (
            <span className="text-[10px] px-2 py-0.5 bg-[#F7F4EF] border border-[#E0D9F0] rounded-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] max-w-36 truncate">
              {campaignName}
            </span>
          )}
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
      <p className="text-sm text-[#2D2635] leading-relaxed mb-4">{post.content}</p>

      {/* Historial colapsable */}
      <button
        onClick={() => setHistoryOpen(v => !v)}
        className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] hover:text-[#6B56B0] mb-3 flex items-center gap-1"
      >
        {historyOpen ? "▾" : "▸"} VER HISTORIAL DE ESTADOS
      </button>
      {historyOpen && (
        <div className="mb-4 pl-3 border-l border-[#E0D9F0]">
          <StatusHistory history={post.statusHistory} />
        </div>
      )}

      {/* Reject form */}
      {rejectMode && (
        <div className="mb-4 p-3 bg-[#FDF8F8] border border-[#BE7575]/30 rounded-[4px]">
          <Textarea
            label="Motivo del rechazo (obligatorio)"
            value={reason}
            onChange={e => { setReason(e.target.value); setReasonErr(null); }}
            error={reasonErr}
            placeholder="Describe por qué se rechaza esta publicación..."
            rows={3}
            charCount={reason.length}
          />
          <div className="flex gap-2 mt-3">
            <Button variant="danger" size="sm" onClick={handleReject}>Confirmar rechazo</Button>
            <Button variant="secondary" size="sm" onClick={() => { setRejectMode(false); setReason(""); setReasonErr(null); }}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      {/* Actions */}
      {!rejectMode && post.status === "review" && (
        <div className="flex gap-2 pt-3 border-t border-[#E0D9F0]">
          <Button variant="primary" size="sm" onClick={() => onApprove(post.id)} className="flex-1">
            ✓ Aprobar
          </Button>
          <Button variant="danger" size="sm" onClick={() => setRejectMode(true)} className="flex-1">
            ✕ Rechazar
          </Button>
        </div>
      )}
    </Card>
  );
}
