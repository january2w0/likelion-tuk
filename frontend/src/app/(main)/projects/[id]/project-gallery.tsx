"use client"

import Image from "next/image"
import { useCallback, useState } from "react"

import styles from "./page.module.css"

type ProjectGalleryProps = {
  images: string[]
  title: string
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const hasMultipleImages = images.length > 1

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length)
  }, [images.length])

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % images.length)
  }, [images.length])

  if (images.length === 0) {
    return (
      <div className={styles.galleryFallback} aria-label={`${title} 프로젝트 이미지 없음`}>
        <span>{title}</span>
      </div>
    )
  }

  return (
    <section className={styles.projectGallery} aria-label={`${title} 프로젝트 이미지`}>
      <div
        className={styles.galleryViewport}
        tabIndex={hasMultipleImages ? 0 : undefined}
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
        <button
          type="button"
          className={styles.galleryStage}
          key={`${images[activeIndex]}-${activeIndex}`}
          onClick={showNext}
          aria-label="다음 이미지 보기"
          disabled={!hasMultipleImages}
        >
          <Image
            src={images[activeIndex]}
            alt=""
            fill
            aria-hidden="true"
            sizes="(max-width: 1023px) calc(100vw - 2.5rem), 58rem"
            className={styles.galleryGlowImage}
          />
          <Image
            src={images[activeIndex]}
            alt={`${title} 프로젝트 화면 ${activeIndex + 1}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1023px) calc(100vw - 2.5rem), 58rem"
            className={styles.galleryStageImage}
          />
        </button>

        {hasMultipleImages && (
          <div className={styles.galleryPosition} aria-label={`${images.length}장 중 ${activeIndex + 1}번째`}>
            {images.map((image, index) => (
              <button
                key={`${image}-position-${index}`}
                type="button"
                aria-label={`${index + 1}번째 이미지로 이동`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
                className={styles.galleryPositionItem}
              />
            ))}
          </div>
        )}
      </div>

      {hasMultipleImages && (
        <div className={styles.galleryThumbnails} aria-label="프로젝트 이미지 목록">
          {images.map((image, index) => (
            <button
              key={`${image}-thumbnail-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${index + 1}번째 이미지 보기`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={styles.galleryThumbnail}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="9rem"
                className={styles.galleryThumbnailImage}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
