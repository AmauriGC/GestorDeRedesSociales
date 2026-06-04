"use client";
import { useState }   from "react";
import { Input }      from "@/components/ui/Input";
import { Button }     from "@/components/ui/Button";
import { Select }     from "@/components/ui/Select";
import { validateBrandName } from "@/modules/brands/validations/brandNameValidation";
import { CATEGORIES, SOCIAL_NETWORKS } from "@/data/mockData";
import type { Brand, BrandFormData, BrandNetworkInput, BrandType, SocialNetworkCode } from "@/types";

interface BrandFormProps {
  initialData?: Brand | null;
  onSubmit: (data: BrandFormData) => void;
  onCancel: () => void;
}

export function BrandForm({ initialData, onSubmit, onCancel }: BrandFormProps) {
  const isEdit = !!initialData;

  const [name,       setName]       = useState(initialData?.name ?? "");
  const [type,       setType]       = useState<BrandType>(initialData?.type ?? "brand");
  const [categories, setCategories] = useState<string[]>(initialData?.categories ?? []);
  const [networks,   setNetworks]   = useState<BrandNetworkInput[]>(
    initialData?.networks.map(n => ({ networkCode: n.networkCode, handle: n.handle, followers: n.followers })) ?? []
  );
  const [nameErr, setNameErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setNameErr(validateBrandName(e.target.value));
  };

  const toggleCategory = (id: string) => {
    setCategories(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  const isNetworkSelected = (code: SocialNetworkCode) => networks.some(n => n.networkCode === code);

  const toggleNetwork = (code: SocialNetworkCode) => {
    setNetworks(prev =>
      isNetworkSelected(code)
        ? prev.filter(n => n.networkCode !== code)
        : [...prev, { networkCode: code, handle: "", followers: 0 }]
    );
  };

  const updateHandle = (code: SocialNetworkCode, handle: string) => {
    setNetworks(prev => prev.map(n => n.networkCode === code ? { ...n, handle } : n));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = validateBrandName(name);
    setNameErr(nErr);
    if (nErr || networks.length === 0) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    setLoading(false);
    onSubmit({ name, type, categories, networks });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Input
        label="Nombre de la marca"
        type="text"
        value={name}
        onChange={handleNameChange}
        error={nameErr}
        placeholder="Ej. Mi Empresa S.A."
        autoFocus
      />

      <Select
        label="Tipo"
        value={type}
        onChange={e => setType(e.target.value as BrandType)}
        options={[
          { value: "brand",   label: "Marca / Empresa" },
          { value: "profile", label: "Perfil Personal" },
        ]}
      />

      {/* Categorías */}
      <div>
        <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
          Categorías
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => toggleCategory(cat.id)}
              className={`text-sm px-3 py-1 rounded-sm border transition-all font-[family-name:var(--font-ibm-mono)] ${
                categories.includes(cat.id)
                  ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                  : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Redes sociales */}
      <div>
        <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)] mb-2">
          Redes sociales a gestionar {!isEdit && "*"}
        </p>
        {networks.length === 0 && !isEdit && (
          <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)] mb-2">
            ✕ Selecciona al menos una red
          </p>
        )}
        <div className="space-y-3">
          {SOCIAL_NETWORKS.map(net => {
            const selected = isNetworkSelected(net.code as SocialNetworkCode);
            const entry    = networks.find(n => n.networkCode === net.code);
            return (
              <div key={net.code}>
                <button
                  type="button"
                  onClick={() => toggleNetwork(net.code as SocialNetworkCode)}
                  className={`text-sm px-3 py-1 rounded-sm border transition-all font-[family-name:var(--font-ibm-mono)] ${
                    selected
                      ? "bg-[#8B7EC8] text-white border-[#8B7EC8]"
                      : "bg-white text-[#7B7490] border-[#E0D9F0] hover:border-[#C4B8E6]"
                  }`}
                >
                  {net.name}
                </button>
                {selected && (
                  <div className="mt-1.5 ml-2">
                    <Input
                      label=""
                      type="text"
                      value={entry?.handle ?? ""}
                      onChange={e => updateHandle(net.code as SocialNetworkCode, e.target.value)}
                      placeholder={`@handle de ${net.name} (opcional)`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <Button type="submit" variant="primary" loading={loading} className="flex-1">
          {isEdit ? "Guardar cambios" : "Crear marca"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
