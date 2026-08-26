"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { useCallback, useState } from "react"

import { cn } from "@/lib/utils"
import { getYouTubeVideoId } from "@/lib/youtube"

import styles from "./page.module.css"

type ProjectGalleryProps = {
  images: string[]
  title: string
  youtubeUrl?: string
}

type GalleryItem =
  | { type: "video"; id: string; embedUrl: string }
  | { type: "image"; src: string; imageIndex: number }

export function ProjectGallery({ images, title, youtubeUrl }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const youtubeVideoId =
    getYouTubeVideoId(youtubeUrl) ??
    images.map((image) => getYouTubeVideoId(image)).find(Boolean) ??
    null
  const validImages = images.filter((image) => !getYouTubeVideoId(image))
  const items: GalleryItem[] = [
    ...(youtubeVideoId
      ? ([{
          type: "video",
          id: youtubeVideoId,
          embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`,
        }] satisfies GalleryItem[])
      : []),
    ...validImages.map((src, imageIndex) => ({
      type: "image" as const,
      src,
      imageIndex,
    })),
  ]
  const activeItem = items[activeIndex] ?? items[0]
  const hasMultipleItems = items.length > 1

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length)
  }, [items.length])

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % items.length)
  }, [items.length])

  if (!activeItem) {
    return (
      <div className={styles.galleryFallback} aria-label={`${title} 프로젝트 미디어 없음`}>
        <span>{title}</span>
      </div>
    )
  }

  return (
    <section className={styles.projectGallery} aria-label={`${title} 프로젝트 미디어`}>
      <div
        className={styles.galleryViewport}
        tabIndex={hasMultipleItems ? 0 : undefined}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault()
            showPrevious()
          }

          if (event.key === "ArrowRight") {
            event.preventDefault()
            showNext()
          }
        }}
      >
        {activeItem.type === "video" ? (
          <div className={styles.galleryVideoStage} key={`youtube-${activeItem.id}`}>
            <iframe
              className={styles.galleryVideoFrame}
              src={activeItem.embedUrl}
              title={`${title} 프로젝트 영상`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : (
          <button
            type="button"
            className={styles.galleryStage}
            key={`${activeItem.src}-${activeIndex}`}
            onClick={showNext}
            aria-label="다음 미디어 보기"
            disabled={!hasMultipleItems}
          >
            <Image
              src={activeItem.src}
              alt=""
              fill
              aria-hidden="true"
              sizes="(max-width: 1023px) calc(100vw - 2.5rem), 58rem"
              className={styles.galleryGlowImage}
            />
            <Image
              src={activeItem.src}
              alt={`${title} 프로젝트 화면 ${activeItem.imageIndex + 1}`}
              fill
              priority={activeItem.imageIndex === 0 && !youtubeVideoId}
              sizes="(max-width: 1023px) calc(100vw - 2.5rem), 58rem"
              className={styles.galleryStageImage}
            />
          </button>
        )}

        {hasMultipleItems && (
          <>
            <button
              type="button"
              className={cn(styles.galleryNavigationButton, styles.galleryNavigationPrevious)}
              onClick={showPrevious}
              aria-label={`이전 미디어 보기, ${items.length}개 중 ${activeIndex + 1}번째`}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className={cn(styles.galleryNavigationButton, styles.galleryNavigationNext)}
              onClick={showNext}
              aria-label={`다음 미디어 보기, ${items.length}개 중 ${activeIndex + 1}번째`}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {hasMultipleItems && (
        <div className={styles.galleryThumbnails} aria-label="프로젝트 미디어 목록">
          {items.map((item, index) => (
            <button
              key={`${item.type}-${index}-thumbnail`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={item.type === "video" ? "프로젝트 영상 보기" : `${item.imageIndex + 1}번째 이미지 보기`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={cn(
                styles.galleryThumbnail,
                item.type === "video" && styles.galleryVideoThumbnail,
              )}
            >
              {item.type === "video" ? (
                <>
                  <Image
                    src={`https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`}
                    alt=""
                    fill
                    sizes="9rem"
                    className={styles.galleryThumbnailImage}
                  />
                  <span className={styles.galleryVideoThumbnailIcon} aria-hidden="true">
                    <Play />
                  </span>
                </>
              ) : (
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="9rem"
                  className={styles.galleryThumbnailImage}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
