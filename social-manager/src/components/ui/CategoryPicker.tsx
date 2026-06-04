"use client";
import { CATEGORIES } from "@/data/mockData";

interface Props {
  selected: string[];
  onChange: (ids: string[]) => void;
}

export function CategoryPicker({ selected, onChange }: Props) {
  const toggle = (id: string) =>
    onChange(selected.includes(id) ? selected.filter(c => c !== id) : [...selected, id]);

  return (
    <div>
      <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
        Categorías
      </p>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => toggle(cat.id)}
            className={`text-sm px-3 py-1 rounded-sm border transition-all font-[family-name:var(--font-ibm-mono)] ${
              selected.includes(cat.id)
                ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
