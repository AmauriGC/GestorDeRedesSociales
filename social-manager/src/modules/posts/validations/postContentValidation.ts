/* Validación de contenido de publicación — archivo independiente */

const LIMITS: Record<string, number> = {
  instagram: 2200,
  tiktok:    2200,
  linkedin:  3000,
  facebook:  63206,
  x:         280,
  youtube:   5000,
};

export function validatePostContent(value: string, network?: string): string | null {
  if (!value.trim())
    return "El contenido de la publicación es requerido";
  if (value.trim().length < 10)
    return "El contenido debe tener al menos 10 caracteres";
  if (network) {
    const limit = LIMITS[network];
    if (limit && value.length > limit)
      return `${network === "x" ? "X (Twitter)" : network} permite máximo ${limit} caracteres. Llevas ${value.length}.`;
  }
  return null;
}

export function getCharLimit(network: string): number {
  return LIMITS[network] ?? 3000;
}
