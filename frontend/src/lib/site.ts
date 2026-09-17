export const SITE_ORIGIN = "https://likelion-tuk.org";
export const SITE_URL = `${SITE_ORIGIN}/`;
export const SITE_NAME = "LIKELION TUK";
export const HOME_TITLE = `${SITE_NAME} | 멋쟁이사자처럼 한국공학대학교`;

export function getSiteUrl(path = ""): string {
  return new URL(path.replace(/^\//, ""), SITE_URL).toString();
}
