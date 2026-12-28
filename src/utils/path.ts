export function sitePath(path: string) {
  const cleanPath = path.replace(/^\/+/, '');
  const rawBase = import.meta.env.BASE_URL;
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${base}${cleanPath}`;
}
