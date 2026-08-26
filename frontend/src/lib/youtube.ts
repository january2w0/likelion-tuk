const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/

function sanitizeYouTubeVideoId(value: string | null | undefined) {
  return value && YOUTUBE_VIDEO_ID_PATTERN.test(value) ? value : null
}

export function getYouTubeVideoId(value?: string) {
  if (!value) return null

  try {
    const url = new URL(value)
    const hostname = url.hostname.replace(/^www\./, "")

    if (hostname === "youtu.be") {
      return sanitizeYouTubeVideoId(url.pathname.split("/")[1])
    }

    if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "music.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      if (url.pathname === "/watch") {
        return sanitizeYouTubeVideoId(url.searchParams.get("v"))
      }

      const pathMatch = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/)
      return sanitizeYouTubeVideoId(pathMatch?.[1])
    }
  } catch {
    return null
  }

  return null
}
