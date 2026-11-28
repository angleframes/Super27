import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Lightweight 2D-canvas point-cloud globe for the hero.
 * A gold hub (Kerala) sends arcs to study destinations — a visual of
 * "global education partnerships", not a claim about specific partners.
 * Pauses when off-screen or the tab is hidden; static frame for reduced motion.
 */
const HUB = { lat: 10, lon: 76.3 } // Kerala
const NODES = [
  { lat: 51.5, lon: -0.1 }, { lat: 53.3, lon: -6.3 }, { lat: 55.9, lon: -3.2 }, // UK, Ireland, Scotland
  { lat: 43.7, lon: -79.4 }, { lat: 40.7, lon: -74 }, { lat: 37.8, lon: -122.4 }, // Canada, USA
  { lat: -33.9, lon: 151.2 }, { lat: -37.8, lon: 145 }, { lat: -36.8, lon: 174.8 }, // Australia, NZ
  { lat: 52.5, lon: 13.4 }, { lat: 48.9, lon: 2.4 }, { lat: 25.2, lon: 55.3 }, { lat: 1.35, lon: 103.8 },
]

type V3 = [number, number, number]
const toV = (lat: number, lon: number): V3 => {
  const la = (lat * Math.PI) / 180
  const lo = (lon * Math.PI) / 180
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
}
const slerp = (a: V3, b: V3, t: number): V3 => {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const w = Math.acos(d)
  if (w < 1e-4) return a
  const s = Math.sin(w)
  const k1 = Math.sin((1 - t) * w) / s
  const k2 = Math.sin(t * w) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

export function Globe({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const small = innerWidth < 768
    const N = small ? 650 : 1300
    // fibonacci sphere
    const pts: V3[] = []
    const g = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      pts.push([Math.cos(g * i) * r, y, Math.sin(g * i) * r])
    }
    const hub = toV(HUB.lat, HUB.lon)
    const nodes = NODES.map((n) => toV(n.lat, n.lon))
    const arcs = nodes.map((n) => Array.from({ length: 28 }, (_, i) => {
      const t = i / 27
      const p = slerp(hub, n, t)
      const lift = 1 + Math.sin(Math.PI * t) * 0.18
      return [p[0] * lift, p[1] * lift, p[2] * lift] as V3
    }))

    let w = 0, h = 0, R = 0, cx = 0, cy = 0
    const dpr = Math.min(devicePixelRatio || 1, 1.75)
    const resize = () => {
      const b = canvas.getBoundingClientRect()
      w = b.width; h = b.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      R = Math.min(w, h) * (small ? 0.5 : 0.48)
      cx = small ? w * 0.64 : w * 0.7
      cy = small ? h * 0.34 : h * 0.42
    }
    resize()

    let rotY = -1.2 - (HUB.lon * Math.PI) / 180 + 0.5 // start with Kerala in view
    const tilt = 0.32
    let tx = 0, ty = 0, px = 0, py = 0
    const project = (v: V3): [number, number, number] => {
      const cY = Math.cos(rotY + px), sY = Math.sin(rotY + px)
      const x1 = v[0] * cY + v[2] * sY
      const z1 = -v[0] * sY + v[2] * cY
      const a = tilt + py
      const cX = Math.cos(a), sX = Math.sin(a)
      const y2 = v[1] * cX - z1 * sX
      const z2 = v[1] * sX + z1 * cX
      return [cx + x1 * R, cy - y2 * R, z2]
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        const [x, y, z] = project(p)
        if (z < -0.15) continue
        const a = 0.2 + Math.max(0, z) * 0.75
        ctx.fillStyle = `rgba(247,245,237,${a.toFixed(3)})`
        const s = z > 0.5 ? 1.9 : 1.3
        ctx.fillRect(x, y, s, s)
      }
      // arcs from hub
      const pulse = (time / 2600) % 1
      arcs.forEach((arc, ai) => {
        const proj = arc.map(project)
        ctx.beginPath()
        let started = false
        for (const [x, y, z] of proj) {
          if (z < -0.05) { started = false; continue }
          if (!started) { ctx.moveTo(x, y); started = true } else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = 'rgba(226,167,46,.55)'
        ctx.lineWidth = 1
        ctx.stroke()
        // travelling spark
        const k = Math.floor(((pulse + ai * 0.077) % 1) * (proj.length - 1))
        const [sx, sy, sz] = proj[k]
        if (sz > 0) { ctx.fillStyle = 'rgba(240,207,134,.95)'; ctx.fillRect(sx - 1.2, sy - 1.2, 2.4, 2.4) }
        const [ex, ey, ez] = proj[proj.length - 1]
        if (ez > 0) { ctx.fillStyle = 'rgba(240,207,134,.8)'; ctx.fillRect(ex - 1.5, ey - 1.5, 3, 3) }
      })
      const [hx, hy, hz] = project(hub)
      if (hz > 0) {
        ctx.strokeStyle = 'rgba(226,167,46,.9)'
        ctx.lineWidth = 1
        ctx.strokeRect(hx - 5, hy - 5, 10, 10)
        ctx.fillStyle = '#e2a72e'
        ctx.fillRect(hx - 2, hy - 2, 4, 4)
      }
    }

    const reduce = prefersReducedMotion()
    let raf = 0, visible = true, last = 0
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      const dt = Math.min(50, t - (last || t)); last = t
      rotY += dt * 0.00006
      px += (tx - px) * 0.04; py += (ty - py) * 0.04
      draw(t)
    }
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth - 0.5) * 0.35
      ty = (e.clientY / innerHeight - 0.5) * 0.15
    }
    const onResize = () => { resize(); if (reduce) draw(0) }
    if (!reduce && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onMove, { passive: true })
    addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('pointermove', onMove)
      removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />
}
