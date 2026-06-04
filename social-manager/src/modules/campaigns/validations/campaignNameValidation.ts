export function validateCampaignName(value: string): string | null {
  if (!value.trim())
    return "El nombre de la campaña es requerido";
  if (value.trim().length < 5)
    return "El nombre debe tener al menos 5 caracteres";
  if (value.trim().length > 100)
    return "El nombre no puede exceder 100 caracteres";
  if (/[!@#$%^&*()_+={}[\]|\\<>?/]/.test(value))
    return "El nombre no debe contener caracteres especiales";
  return null;
}

export function validateCampaignObjective(value: string): string | null {
  if (!value.trim())
    return "El objetivo de la campaña es requerido";
  if (value.trim().length < 20)
    return "Describe el objetivo con al menos 20 caracteres";
  if (value.trim().length > 500)
    return "El objetivo no puede exceder 500 caracteres";
  return null;
}

export function validateCampaignDates(startDate: string, endDate: string): string | null {
  if (!startDate) return "La fecha de inicio es requerida";
  if (!endDate)   return "La fecha de fin es requerida";

  // Parsear como fechas locales (evita desplazamiento UTC)
  const [sy, sm, sd] = startDate.split('-').map(Number);
  const [ey, em, ed] = endDate.split('-').map(Number);
  const startLocal = new Date(sy, sm - 1, sd);
  const endLocal   = new Date(ey, em - 1, ed);

  const today = new Date();
  const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (startLocal < todayLocal)
    return "La fecha de inicio no puede ser anterior a hoy";
  if (endLocal <= startLocal)
    return "La fecha de fin debe ser posterior a la de inicio";
  return null;
}
