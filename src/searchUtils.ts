/**
 * Normalise une chaîne francophone pour une recherche tolérante aux accents,
 * aux ligatures (`œ` / `æ`), à la casse et aux apostrophes typographiques.
 */
export function normalizeSearch(value: string): string {
  return value
    .replace(/[œŒ]/g, 'oe')
    .replace(/[æÆ]/g, 'ae')
    .replace(/[’‘]/g, "'")
    .replace(/\u00a0/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Découpe une requête utilisateur normalisée en jetons non vides.
 */
export function tokenizeQuery(query: string): string[] {
  const normalized = normalizeSearch(query);
  return normalized ? normalized.split(/\s+/).filter(Boolean) : [];
}

/**
 * Vérifie que chaque jeton de `query` apparaît dans `haystack` (sans tenir compte des accents).
 */
export function matchesSearch(haystack: string, query: string): boolean {
  const tokens = tokenizeQuery(query);
  if (tokens.length === 0) return true;
  const normalizedHaystack = normalizeSearch(haystack);
  return tokens.every(token => normalizedHaystack.includes(token));
}

/**
 * Calcule un score de pertinence (> 0) pour trier les résultats d'une recherche globale.
 */
export function scoreSearchMatch(
  params: { title: string; subtitle?: string; keywords?: string },
  tokens: string[],
  rawNormalizedQuery: string
): number {
  const normTitle = normalizeSearch(params.title);
  const normSubtitle = params.subtitle ? normalizeSearch(params.subtitle) : '';
  const normKeywords = params.keywords ? normalizeSearch(params.keywords) : '';
  const combined = `${normTitle} ${normSubtitle} ${normKeywords}`;

  if (tokens.length === 0) return 1;
  if (!tokens.every(token => combined.includes(token))) return 0;

  let score = 1;
  if (rawNormalizedQuery) {
    if (normTitle === rawNormalizedQuery) score += 120;
    else if (normTitle.startsWith(rawNormalizedQuery)) score += 90;
    else if (normTitle.includes(rawNormalizedQuery)) score += 65;
  }

  for (const token of tokens) {
    if (normTitle.includes(token)) score += 25;
    if (normSubtitle.includes(token)) score += 12;
    if (normKeywords.includes(token)) score += 5;
  }

  return score;
}
