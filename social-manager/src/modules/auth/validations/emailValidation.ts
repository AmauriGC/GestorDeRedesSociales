/* Validación de correo electrónico — archivo independiente */

export function validateEmail(value: string): string | null {
  if (!value.trim())
    return "El correo es requerido";
  if (value.length > 254)
    return "El correo es demasiado largo";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(value))
    return "Ingresa un correo válido (ej. nombre@dominio.com)";
  return null;
}
