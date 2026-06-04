"use client";
import { clsx } from "clsx";
import { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  footer?: React.ReactNode;
}

const sizeStyles = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

export function Modal({ open, onClose, title, children, size = "md", footer }: ModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#2D2635]/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className={clsx(
          "relative w-full bg-white border border-[#E0D9F0] rounded-[6px]",
          "shadow-[0_8px_32px_rgba(139,126,200,0.20)]",
          sizeStyles[size],
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E0D9F0]">
          <h2 className="text-base font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] text-[#A89EB8] hover:bg-[#FBF0F0] hover:text-[#BE7575] transition-colors"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>
        {/* Body */}
        <div className="px-5 py-4">{children}</div>
        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-[#E0D9F0]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
