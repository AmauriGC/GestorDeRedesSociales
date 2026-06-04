/* Validación de nombre — archivo independiente */

export function validateName(value: string): string | null {
  if (!value.trim())
    return "El nombre es requerido";
  if (value.trim().length < 3)
    return "El nombre debe tener al menos 3 caracteres";
  if (value.trim().length > 80)
    return "El nombre no puede exceder 80 caracteres";
  if (/[0-9!@#$%^&*()_+={}\[\]|\\<>?/]/.test(value))
    return "El nombre no debe contener números ni caracteres especiales";
  return null;
}
