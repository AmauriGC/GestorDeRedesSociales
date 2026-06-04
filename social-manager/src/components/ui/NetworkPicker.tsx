"use client";
import { SOCIAL_NETWORKS } from "@/data/mockData";
import type { SocialNetworkCode } from "@/types";

interface Props {
  selected: SocialNetworkCode[];
  onChange: (codes: SocialNetworkCode[]) => void;
  error?: string | null;
}

export function NetworkPicker({ selected, onChange, error }: Props) {
  const toggle = (code: SocialNetworkCode) =>
    onChange(
      selected.includes(code)
        ? selected.filter(c => c !== code)
        : [...selected, code]
    );

  return (
    <div>
      <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
        Redes sociales a gestionar *
      </p>
      {error && (
        <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)] mb-2">
          ✕ {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {SOCIAL_NETWORKS.map(net => (
          <button
            key={net.code}
            type="button"
            onClick={() => toggle(net.code as SocialNetworkCode)}
            className={`text-sm px-3 py-1 rounded-sm border transition-all font-[family-name:var(--font-ibm-mono)] ${
              selected.includes(net.code as SocialNetworkCode)
                ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
            }`}
          >
            {net.name}
          </button>
        ))}
      </div>
    </div>
  );
}
