"use client";
import { SPECIALTIES } from "@/data/mockData";

interface Props {
  selected: string[];
  onChange: (ids: string[]) => void;
}

export function SpecialtyPicker({ selected, onChange }: Props) {
  const toggle = (id: string) =>
    onChange(selected.includes(id) ? selected.filter(s => s !== id) : [...selected, id]);

  return (
    <div>
      <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
        Especialidades
      </p>
      <div className="flex flex-wrap gap-2">
        {SPECIALTIES.map(sp => (
          <button
            key={sp.id}
            type="button"
            onClick={() => toggle(sp.id)}
            className={`text-sm px-3 py-1 rounded-sm border transition-all font-[family-name:var(--font-ibm-mono)] ${
              selected.includes(sp.id)
                ? "bg-[#6B9EC8] text-white border-[#6B9EC8]"
                : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#9EC4E0]"
            }`}
          >
            {sp.name}
          </button>
        ))}
      </div>
    </div>
  );
}
