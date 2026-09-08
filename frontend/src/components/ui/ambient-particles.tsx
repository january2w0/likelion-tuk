"use client"

import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  velocityX: number
  velocityY: number
  radius: number
  alpha: number
  phase: number
}

type AmbientParticlesProps = {
  className?: string
  canvasClassName?: string
  density?: number
}

const seededValue = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

const createParticles = (
  width: number,
  height: number,
  density: number,
): Particle[] => {
  const baseCount = Math.max(
    24,
    Math.min(120, Math.floor((width * height) / 9000)),
  )
  const count = Math.max(1, Math.round(baseCount * density))

  return Array.from({ length: count }, (_, index) => ({
    x: seededValue(index + 1) * width,
    y: seededValue(index + 17) * height,
    velocityX: (seededValue(index + 31) - 0.5) * 0.075,
    velocityY: (seededValue(index + 47) - 0.5) * 0.055,
    radius: 0.7 + seededValue(index + 61) * 1.2,
    alpha: 0.2 + seededValue(index + 79) * 0.42,
    phase: seededValue(index + 97) * Math.PI * 2,
  }))
}

export function AmbientParticles({
  className,
  canvasClassName,
  density = 1,
}: AmbientParticlesProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!root || !canvas || !context) return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduceMotion = motionQuery.matches
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let disposed = false
    let previousTime = performance.now()

    const computed = getComputedStyle(canvas)
    const accentColor = computed.color
    const connectionColor = computed.outlineColor

    const resize = () => {
      const bounds = root.getBoundingClientRect()
      const nextWidth = Math.max(1, Math.round(bounds.width))
      const nextHeight = Math.max(1, Math.round(bounds.height))
      const pixelRatio = Math.min(window.devicePixelRatio, 1.5)

      width = nextWidth
      height = nextHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      particles = createParticles(width, height, density)
    }

    const draw = (time: number, delta: number) => {
      context.save()
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.restore()

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index]

        if (!reduceMotion) {
          particle.x += particle.velocityX * delta
          particle.y += particle.velocityY * delta

          if (particle.x < -8) particle.x = width + 8
          if (particle.x > width + 8) particle.x = -8
          if (particle.y < -8) particle.y = height + 8
          if (particle.y > height + 8) particle.y = -8
        }

        for (
          let comparison = index + 1;
          comparison < particles.length;
          comparison += 1
        ) {
          const neighbor = particles[comparison]
          const distanceX = neighbor.x - particle.x
          const distanceY = neighbor.y - particle.y
          if (Math.abs(distanceX) > 88 || Math.abs(distanceY) > 88) continue
          const distance = Math.hypot(distanceX, distanceY)
          if (distance > 88) continue

          context.globalAlpha = (1 - distance / 88) * 0.055
          context.strokeStyle = connectionColor
          context.lineWidth = 0.7
          context.beginPath()
          context.moveTo(particle.x, particle.y)
          context.lineTo(neighbor.x, neighbor.y)
          context.stroke()
        }

        const breathe =
          0.78 + Math.sin(time * 0.00055 + particle.phase) * 0.22
        context.globalAlpha = particle.alpha * breathe
        context.fillStyle = accentColor
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
    }

    const render = (time: number) => {
      frame = 0
      if (disposed || !visible || reduceMotion) return

      const delta = Math.min(time - previousTime, 32)
      previousTime = time
      draw(time, delta)
      frame = window.requestAnimationFrame(render)
    }

    const start = () => {
      if (frame || disposed || !visible || reduceMotion) return
      previousTime = performance.now()
      frame = window.requestAnimationFrame(render)
    }

    const syncMotionPreference = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches
      window.cancelAnimationFrame(frame)
      frame = 0
      draw(performance.now(), 0)
      start()
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
      draw(performance.now(), 0)
      start()
    })
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) {
        window.cancelAnimationFrame(frame)
        frame = 0
        return
      }
      start()
    })

    resizeObserver.observe(root)
    visibilityObserver.observe(root)
    motionQuery.addEventListener("change", syncMotionPreference)
    resize()
    draw(previousTime, 0)
    start()

    return () => {
      disposed = true
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      motionQuery.removeEventListener("change", syncMotionPreference)
    }
  }, [density])

  return (
    <div ref={rootRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className={canvasClassName} />
    </div>
  )
}
