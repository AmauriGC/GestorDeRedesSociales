/* Validación de contraseña — archivo independiente */

export function validatePassword(value: string): string | null {
  if (!value)
    return "La contraseña es requerida";
  if (value.length < 8)
    return "Mínimo 8 caracteres";
  if (!/[A-Z]/.test(value))
    return "Debe incluir al menos una mayúscula";
  if (!/[0-9]/.test(value))
    return "Debe incluir al menos un número";
  return null;
}

export function validateConfirmPassword(password: string, confirm: string): string | null {
  if (!confirm)
    return "Confirma tu contraseña";
  if (password !== confirm)
    return "Las contraseñas no coinciden";
  return null;
}
