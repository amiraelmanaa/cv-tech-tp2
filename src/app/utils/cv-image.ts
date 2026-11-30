/** Image utilisée quand le CV n'a pas d'image valide. */
export const DEFAULT_AVATAR = 'images/default.svg';

/**
 * Transforme le champ "path" d'un CV en URL d'image utilisable.
 * - vide                    -> image par défaut
 * - http(s)://...           -> utilisé tel quel
 * - images/xxx.svg (local)  -> utilisé tel quel (dossier /public)
 * - autre (ex: "photo.png") -> image par défaut (on ne connaît pas son hébergement)
 */
export function cvImage(path: string | null | undefined): string {
  if (!path) return DEFAULT_AVATAR;
  if (path.startsWith('images/')) return path;
  try {
    const url = new URL(path);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.toString();
  } catch {
    // Chemin invalide : utiliser l'avatar local.
  }
  return DEFAULT_AVATAR;
}
