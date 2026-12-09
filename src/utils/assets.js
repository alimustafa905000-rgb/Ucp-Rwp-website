/**
 * Cleans up asset paths so they work in both dev and production builds.
 *
 * Handles values such as " /images/a.jpeg" (leading space) and
 * "/public/images/a.jpeg" (Vite serves /public files from the site root).
 */
export function normalizeAssetPath(src) {
  if (!src) return '';
  let value = String(src).trim();
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value;
  }
  value = value.replace(/^\/?public\//, '/');
  if (!value.startsWith('/')) value = `/${value}`;
  return value;
}

/** Trims external links and drops anything that is not an http(s) URL. */
export function normalizeLink(href) {
  if (!href) return '';
  const value = String(href).trim();
  return /^https?:\/\//i.test(value) ? value : '';
}
