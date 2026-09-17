export const SITE_ORIGIN = "https://likelion-tuk.org";
export const SITE_URL = `${SITE_ORIGIN}/`;

export function getSiteUrl(path = ""): string {
  return new URL(path.replace(/^\//, ""), SITE_URL).toString();
}
