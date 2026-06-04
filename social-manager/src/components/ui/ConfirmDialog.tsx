"use client";
import { Button } from "@/components/ui/Button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: "danger" | "warning";
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirmar",
  onConfirm,
  onCancel,
  variant = "danger",
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#2D2635]/40 backdrop-blur-[2px]"
        onClick={onCancel}
      />
      <div className="relative w-full max-w-sm bg-white border border-[#E0D9F0] rounded-[6px] shadow-[0_8px_32px_rgba(139,126,200,0.20)]">
        <div className="px-5 py-4 border-b border-[#E0D9F0]">
          <h2 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
            {title}
          </h2>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm text-[#7B7490] leading-relaxed">{message}</p>
        </div>
        <div className="flex gap-2 px-5 py-4 border-t border-[#E0D9F0] justify-end">
          <Button variant="secondary" size="sm" onClick={onCancel}>
            Cancelar
          </Button>
          <Button variant={variant === "danger" ? "danger" : "ghost"} size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
