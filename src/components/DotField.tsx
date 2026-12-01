import { useEffect, useRef } from 'react'
import type { ArtVariant } from '../content'

type DotFieldProps = {
  variant: ArtVariant
  color?: string
  accent?: string
  count?: number
  speed?: number
  interactive?: boolean
  className?: string
}

type Point = {
  x: number
  y: number
  z: number
  phase: number
  bright: number
  accent: boolean
  size: number
}

type BuiltPoints = {
  points: Point[]
  cols: number
  rows: number
}

const TAU = Math.PI * 2

const VARIANTS = {
  knot: { fit: 0.128, tilt: -0.32, spin: 0.1, cam: 8, depth: 2.6, dot: 1 },
  sphere: {
    fit: 0.285,
    tilt: -0.14,
    spin: 0.075,
    cam: 7.5,
    depth: 1.5,
    dot: 0.95,
  },
  field: {
    fit: 0.245,
    tilt: -0.95,
    spin: 0.022,
    cam: 8.5,
    depth: 1.15,
    dot: 0.8,
  },
  globe: {
    fit: 0.31,
    tilt: -0.24,
    spin: 0.055,
    cam: 7.5,
    depth: 1.18,
    dot: 0.84,
  },
} as const

function buildPoints(variant: ArtVariant, count: number): BuiltPoints {
  const points: Point[] = []
  let cols = 0
  let rows = 0

  if (variant === 'field' || variant === 'globe') {
    cols = Math.max(10, Math.round(Math.sqrt(count * 1.65)))
    rows = Math.max(8, Math.round(count / cols))
    count = cols * rows
  }

  for (let i = 0; i < count; i += 1) {
    let x = 0
    let y = 0
    let z = 0

    if (variant === 'knot') {
      const u = (i / count) * TAU
      const major = 1.65
      const minor = 0.62
      const ring = major + minor * Math.cos(3 * u)
      x = ring * Math.cos(2 * u)
      z = ring * Math.sin(2 * u)
      y = minor * Math.sin(3 * u) * 1.6

      const jitter = 0.035 + Math.random() * 0.1
      x += (Math.random() - 0.5) * jitter
      y += (Math.random() - 0.5) * jitter
      z += (Math.random() - 0.5) * jitter
    } else if (variant === 'sphere') {
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count))
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const ridge = 1 + 0.055 * Math.sin(6 * theta + 2.5 * phi)
      x = ridge * Math.sin(phi) * Math.cos(theta) * 1.12
      y = ridge * Math.cos(phi) * 1.12
      z = ridge * Math.sin(phi) * Math.sin(theta) * 1.12
    } else if (variant === 'globe') {
      const col = i % cols
      const row = Math.floor(i / cols)
      const latMin = -Math.PI * 0.44
      const latMax = Math.PI * 0.44
      const lat = latMin + (row / Math.max(1, rows - 1)) * (latMax - latMin)
      const lon = (col / cols) * TAU
      const radius = 1.06 + Math.random() * 0.02

      x = radius * Math.cos(lat) * Math.cos(lon)
      y = radius * Math.sin(lat)
      z = radius * Math.cos(lat) * Math.sin(lon)
    } else {
      const col = i % cols
      const row = Math.floor(i / cols)
      const gx = (col / Math.max(1, cols - 1)) * 2 - 1
      const gy = (row / Math.max(1, rows - 1)) * 2 - 1
      x = gx * 1.9
      z = gy * 1.15
      y =
        Math.sin(gx * Math.PI * 1.2) * Math.cos(gy * Math.PI * 1.6) * 0.24
    }

    points.push({
      x,
      y,
      z,
      phase: Math.random() * TAU,
      bright: 0.35 + Math.random() * 0.65,
      accent: Math.random() < (variant === 'globe' ? 0.075 : 0.12),
      size: 0.6 + Math.random() * 1.4,
    })
  }

  return { points, cols, rows }
}

export function DotField({
  variant,
  color = '#ede9df',
  accent = '#d7ff4f',
  count = 1400,
  speed = 1,
  interactive = true,
  className = '',
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 720px)').matches
    const built = buildPoints(
      variant,
      Math.max(220, Math.round(count * (mobile ? 0.55 : 1))),
    )
    const config = VARIANTS[variant]

    let width = 1
    let height = 1
    let dpr = 1
    let pixelWidth = 1
    let pixelHeight = 1

    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0

    let rafId = 0
    let running = false
    let lastFrame = 0
    let inView = true
    let documentVisible = !document.hidden
    let disposed = false

    const projectPoint = (
      point: Point,
      time: number,
    ): { x: number; y: number; depth: number } => {
      const rotY = time * config.spin * speed + pointerX * 0.3
      const rotX =
        config.tilt +
        pointerY * 0.2 +
        Math.sin(time * 0.21) * (variant === 'field' ? 0.015 : 0.045)

      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const x1 = point.x * cosY + point.z * sinY
      const z1 = -point.x * sinY + point.z * cosY

      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const y2 = point.y * cosX - z1 * sinX
      const z2 = point.y * sinX + z1 * cosX

      const perspective = config.cam / (config.cam - z2)
      const unit = Math.min(width, height) * config.fit
      const depth = Math.max(0, Math.min(1, (z2 / config.depth + 1) / 2))

      return {
        x: width / 2 + x1 * unit * perspective,
        y: height / 2 + y2 * unit * perspective,
        depth,
      }
    }

    const draw = (now: number) => {
      if (disposed) return

      const time = reduced ? 2.2 : now / 1000
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      const positions = new Array<{ x: number; y: number; depth: number }>(
        built.points.length,
      )

      for (let i = 0; i < built.points.length; i += 1) {
        positions[i] = projectPoint(built.points[i], time)
      }

      if (variant === 'field' || variant === 'globe') {
        context.beginPath()
        for (let i = 0; i < built.points.length; i += 1) {
          const col = i % built.cols
          const row = Math.floor(i / built.cols)
          const current = positions[i]

          if (col < built.cols - 1 && i + 1 < positions.length) {
            context.moveTo(current.x, current.y)
            context.lineTo(positions[i + 1].x, positions[i + 1].y)
          }
          if (row < built.rows - 1 && i + built.cols < positions.length) {
            const next = positions[i + built.cols]
            context.moveTo(current.x, current.y)
            context.lineTo(next.x, next.y)
          }
        }
        context.strokeStyle = color
        context.lineWidth = variant === 'globe' ? 0.42 : 0.55
        context.globalAlpha = variant === 'globe' ? 0.045 : 0.1
        context.stroke()
      }

      for (let i = 0; i < built.points.length; i += 1) {
        const point = built.points[i]
        const position = positions[i]
        const twinkle =
          0.82 + 0.18 * Math.sin(time * 1.4 + point.phase + point.x * 2)
        const alpha =
          point.bright * (0.2 + position.depth * 0.8) * twinkle
        const radius =
          Math.max(0.45, point.size * (0.55 + position.depth * 0.85)) *
          config.dot

        context.fillStyle = point.accent ? accent : color
        context.globalAlpha = (point.accent ? 0.95 : 0.75) * alpha

        if (point.accent && radius > 1) {
          context.globalAlpha = 0.055 * alpha
          context.beginPath()
          context.arc(
            position.x,
            position.y,
            radius * 5.5,
            0,
            TAU,
          )
          context.fill()
          context.globalAlpha = (point.accent ? 0.95 : 0.75) * alpha
        }

        context.beginPath()
        context.arc(position.x, position.y, radius, 0, TAU)
        context.fill()
      }

      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
    }

    const loop = (now: number) => {
      if (!running) return
      rafId = window.requestAnimationFrame(loop)

      if (!lastFrame) lastFrame = now
      if (now - lastFrame < 1000 / 40) return
      lastFrame = now

      pointerX += (targetX - pointerX) * 0.045
      pointerY += (targetY - pointerY) * 0.045
      draw(now)
    }

    const start = () => {
      if (reduced || running || !inView || !documentVisible) return
      running = true
      lastFrame = 0
      rafId = window.requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(rafId)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      pixelWidth = Math.round(width * dpr)
      pixelHeight = Math.round(height * dpr)

      if (canvas.width !== pixelWidth) canvas.width = pixelWidth
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight

      draw(performance.now())
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!interactive) return
      if (event.pointerType === 'touch') return

      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1
      targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1
    }

    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
    }

    const onVisibilityChange = () => {
      documentVisible = !document.hidden
      if (documentVisible) start()
      else stop()
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
    })
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) start()
        else stop()
      },
      { threshold: 0.01 },
    )
    intersectionObserver.observe(canvas)

    document.addEventListener('visibilitychange', onVisibilityChange)

    if (interactive) {
      canvas.addEventListener('pointermove', onPointerMove, { passive: true })
      canvas.addEventListener('pointerleave', onPointerLeave)
      canvas.addEventListener('pointercancel', onPointerLeave)
    }

    resize()
    start()

    return () => {
      disposed = true
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      canvas.removeEventListener('pointercancel', onPointerLeave)
    }
  }, [variant, count, color, accent, speed, interactive])

  return (
    <canvas
      ref={canvasRef}
      className={`dot-field ${className}`.trim()}
      aria-hidden="true"
    />
  )
}
