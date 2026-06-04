"use client";
import { useState } from "react";
import { Input }   from "@/components/ui/Input";
import { Button }  from "@/components/ui/Button";

interface CatalogItemFormProps {
  initialName?: string;
  fieldLabel: string;
  onSubmit: (name: string) => void;
  onCancel: () => void;
}

function validateField(value: string): string | null {
  if (!value.trim()) return "El nombre es requerido";
  if (value.trim().length < 2) return "Mínimo 2 caracteres";
  if (value.trim().length > 60) return "Máximo 60 caracteres";
  return null;
}

export function CatalogItemForm({ initialName = "", fieldLabel, onSubmit, onCancel }: CatalogItemFormProps) {
  const [name,    setName]    = useState(initialName);
  const [err,     setErr]     = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isFormValid = !err && name.trim().length >= 2;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const e2 = validateField(name);
    if (e2) { setErr(e2); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setLoading(false);
    onSubmit(name.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input
        label={fieldLabel}
        type="text"
        value={name}
        onChange={e => { setName(e.target.value); setErr(validateField(e.target.value)); }}
        error={err}
        placeholder={`Ej. ${fieldLabel}`}
        autoFocus
      />
      <div className="flex gap-2 pt-1">
        <Button type="submit" variant="primary" loading={loading} disabled={!isFormValid} className="flex-1">
          {initialName ? "Guardar cambios" : "Agregar"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
