"use client";
import { useState } from "react";
import { Input }   from "@/components/ui/Input";
import { Button }  from "@/components/ui/Button";
import type { SocialNetwork, SocialNetworkFormData } from "@/types";

interface SocialNetworkFormProps {
  initialData?: SocialNetwork | null;
  onSubmit: (data: SocialNetworkFormData) => void;
  onCancel: () => void;
}

export function SocialNetworkForm({ initialData, onSubmit, onCancel }: SocialNetworkFormProps) {
  const isEdit = !!initialData;

  const [name,    setName]    = useState(initialData?.name               ?? "");
  const [code,    setCode]    = useState(initialData?.code               ?? "");
  const [rate,    setRate]    = useState(initialData?.engagementRateBase?.toString() ?? "");
  const [nameErr, setNameErr] = useState<string | null>(null);
  const [codeErr, setCodeErr] = useState<string | null>(null);
  const [rateErr, setRateErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validateName = (v: string) =>
    !v.trim() ? "El nombre es requerido" : null;

  const validateCode = (v: string): string | null => {
    if (!v.trim()) return "El código es requerido";
    if (!/^[a-z][a-z0-9-]*$/.test(v)) return "Solo minúsculas, números y guiones, iniciando con letra";
    return null;
  };

  const validateRate = (v: string): string | null => {
    const n = parseFloat(v);
    if (!v.trim() || isNaN(n) || n <= 0) return "Ingresa un número mayor a 0";
    return null;
  };

  // Derived validity
  const rateNum = parseFloat(rate);
  const isFormValid =
    !nameErr && name.trim() &&
    (isEdit || (!codeErr && code.trim())) &&
    !rateErr && rate.trim() && !isNaN(rateNum) && rateNum > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = validateName(name);
    const cErr = isEdit ? null : validateCode(code);
    const rErr = validateRate(rate);
    setNameErr(nErr); setCodeErr(cErr); setRateErr(rErr);
    if (nErr || cErr || rErr) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setLoading(false);
    onSubmit({
      name: name.trim(),
      code: isEdit ? initialData!.code : code.trim(),
      engagementRateBase: rateNum,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input
        label="Nombre de la red"
        type="text"
        value={name}
        onChange={e => { setName(e.target.value); setNameErr(validateName(e.target.value)); }}
        error={nameErr}
        placeholder="Ej. Threads"
        autoFocus
      />
      {!isEdit ? (
        <Input
          label="Código (inmutable una vez creado)"
          type="text"
          value={code}
          onChange={e => { const v = e.target.value.toLowerCase(); setCode(v); setCodeErr(validateCode(v)); }}
          error={codeErr}
          placeholder="Ej. threads"
          hint="Solo minúsculas y guiones. No se puede cambiar después de crearlo."
        />
      ) : (
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium tracking-widest uppercase text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
            Código (inmutable)
          </p>
          <div className="px-3 py-2 bg-[#F7F4EF] border border-[#E0D9F0] rounded-[4px] text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
            {initialData!.code}
          </div>
        </div>
      )}
      <Input
        label="Engagement rate base (%)"
        type="number"
        step="0.01"
        min="0.01"
        value={rate}
        onChange={e => { setRate(e.target.value); setRateErr(validateRate(e.target.value)); }}
        error={rateErr}
        placeholder="Ej. 2.80"
      />
      <div className="flex gap-2 pt-1">
        <Button type="submit" variant="primary" loading={loading} disabled={!isFormValid} className="flex-1">
          {isEdit ? "Guardar cambios" : "Agregar red social"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
