/* Validación de nombre de marca — archivo independiente */

export function validateBrandName(value: string): string | null {
  if (!value.trim())
    return "El nombre de la marca es requerido";
  if (value.trim().length < 2)
    return "El nombre debe tener al menos 2 caracteres";
  if (value.trim().length > 60)
    return "El nombre no puede exceder 60 caracteres";
  return null;
}
