"use client";
import { useState }          from "react";
import { Input }             from "@/components/ui/Input";
import { Textarea }          from "@/components/ui/Textarea";
import { Button }            from "@/components/ui/Button";
import { CategoryPicker }    from "@/components/ui/CategoryPicker";
import {
  validateCampaignName,
  validateCampaignObjective,
  validateCampaignDates,
} from "@/modules/campaigns/validations/campaignNameValidation";
import type { CampaignFormData } from "@/types";

interface CampaignFormProps {
  onSubmit: (data: CampaignFormData) => void;
  onCancel: () => void;
}

// Fecha de hoy en hora local del dispositivo (sin UTC shift)
function todayLocalISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

export function CampaignForm({ onSubmit, onCancel }: CampaignFormProps) {
  const [name,       setName]       = useState("");
  const [objective,  setObjective]  = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [startDate,  setStartDate]  = useState("");
  const [endDate,    setEndDate]    = useState("");
  const [loading,    setLoading]    = useState(false);

  const [nameErr, setNameErr] = useState<string | null>(null);
  const [objErr,  setObjErr]  = useState<string | null>(null);
  const [dateErr, setDateErr] = useState<string | null>(null);

  const todayLocal = todayLocalISO();

  // Derived validity — button habilita solo cuando TODO cumple criterios
  const isFormValid =
    name.trim().length >= 5 && !nameErr &&
    objective.trim().length >= 20 && !objErr &&
    !!startDate && !!endDate &&
    validateCampaignDates(startDate, endDate) === null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = validateCampaignName(name);
    const oErr = validateCampaignObjective(objective);
    const dErr = validateCampaignDates(startDate, endDate);
    setNameErr(nErr); setObjErr(oErr); setDateErr(dErr);
    if (nErr || oErr || dErr) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    setLoading(false);
    onSubmit({ name: name.trim(), objective: objective.trim(), categories, startDate, endDate });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input
        label="Nombre de la campaña"
        type="text"
        value={name}
        onChange={e => { setName(e.target.value); setNameErr(validateCampaignName(e.target.value)); }}
        error={nameErr}
        placeholder="Ej. Lanzamiento Verano 2025"
        autoFocus
      />

      <Textarea
        label="Objetivo de la campaña"
        value={objective}
        onChange={e => { setObjective(e.target.value); setObjErr(validateCampaignObjective(e.target.value)); }}
        error={objErr}
        placeholder="Describe qué quieres lograr con esta campaña (mín. 20 caracteres)"
        rows={3}
        charCount={objective.length}
      />

      <CategoryPicker selected={categories} onChange={setCategories} />
      <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] -mt-2">
        Las categorías seleccionadas se usan para recomendar el equipo ideal (CMs y Diseñadores con experiencia en esas áreas).
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-1.5">
            Fecha de inicio
          </label>
          <input
            type="date"
            value={startDate}
            min={todayLocal}
            onChange={e => {
              setStartDate(e.target.value);
              setDateErr(validateCampaignDates(e.target.value, endDate));
            }}
            className="w-full px-3 py-2 text-sm border border-[#E0D9F0] rounded-[4px] bg-white text-[#2D2635] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15 outline-none font-[family-name:var(--font-ibm-mono)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-1.5">
            Fecha de fin
          </label>
          <input
            type="date"
            value={endDate}
            min={startDate || todayLocal}
            onChange={e => {
              setEndDate(e.target.value);
              setDateErr(validateCampaignDates(startDate, e.target.value));
            }}
            className="w-full px-3 py-2 text-sm border border-[#E0D9F0] rounded-[4px] bg-white text-[#2D2635] focus:border-[#8B7EC8] focus:ring-2 focus:ring-[#8B7EC8]/15 outline-none font-[family-name:var(--font-ibm-mono)]"
          />
        </div>
      </div>
      {dateErr && (
        <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">{dateErr}</p>
      )}

      <div className="flex gap-2 pt-1">
        <Button type="submit" variant="primary" loading={loading} disabled={!isFormValid} className="flex-1">
          Crear campaña
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
