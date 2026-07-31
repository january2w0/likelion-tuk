export function OverlayPreviewFrame({
  src,
  title,
}: {
  src: string
  title: string
}) {
  return (
    <iframe
      className="ds-overlay-preview-frame"
      src={src}
      title={title}
      loading="lazy"
      sandbox="allow-forms allow-same-origin allow-scripts"
    />
  )
}
