/**
 * Prefixes local public asset paths with NEXT_PUBLIC_BASE_PATH for GitHub Pages static export.
 */
export function getAssetUrl(path: string): string {
  const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalizedBasePath =
    rawBasePath && rawBasePath !== "/"
      ? rawBasePath.startsWith("/")
        ? rawBasePath.replace(/\/+$/, "")
        : `/${rawBasePath.replace(/\/+$/, "")}`
      : "";

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBasePath}${normalizedPath}`;
}
