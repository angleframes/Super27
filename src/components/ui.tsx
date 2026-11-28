import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { assetUrl, type Photo, type Shape } from '../content/media'

/** Headline split into masked lines. Animated by the reveal system (data-reveal="lines"). */
export function Lines({
  lines,
  as: Tag = 'span',
  className = '',
  intro = false,
  id,
  ariaHidden,
}: {
  id?: string
  /** hide from screen readers when an sr-only heading carries the text */
  ariaHidden?: boolean
  lines: ReactNode[]
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  /** true = animated by the hero intro instead of on scroll */
  intro?: boolean
}) {
  const attrs = intro ? { 'data-intro': 'lines' } : { 'data-reveal': 'lines' }
  return (
    <Tag id={id} className={className} aria-hidden={ariaHidden || undefined} {...attrs}>
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <span className="line-inner">{l}{i < lines.length - 1 ? ' ' : ''}</span>
        </span>
      ))}
    </Tag>
  )
}

/** The Sterling wordmark. Drop the official logo at public/assets/sterling-logo.svg and set LOGO_FILE. */
const LOGO_FILE: string | null = null // e.g. 'sterling-logo.svg'

export function Wordmark({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  if (LOGO_FILE) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}assets/${LOGO_FILE}`}
        alt="Sterling Study Abroad"
        className={`h-9 w-auto ${tone === 'light' ? 'invert' : ''} ${className}`}
      />
    )
  }
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="Sterling Study Abroad" role="img">
      <span className="serif text-[1.55rem] tracking-tight" aria-hidden>Sterling</span>
      <span className="mt-[3px] text-[.5rem] font-medium tracking-[.42em] opacity-80" aria-hidden>STUDY ABROAD</span>
    </span>
  )
}

const shapeRatio: Record<Shape, string> = {
  landscape: '4 / 3',
  portrait: '3 / 4',
  square: '1 / 1',
}

/**
 * Photo with graceful fallback. If src is null or fails to load, an elegant
 * labelled placeholder is shown so the layout never breaks.
 */
export function Media({
  photo,
  className = '',
  imgClassName = '',
  dark = false,
  label = 'Previous event photo',
  index,
  eager = false,
  style,
  fill = false,
}: {
  photo: Photo
  className?: string
  imgClassName?: string
  dark?: boolean
  label?: string
  index?: number
  eager?: boolean
  style?: CSSProperties
  /** fill the parent instead of using the photo's shape ratio */
  fill?: boolean
}) {
  const url = assetUrl(photo.src)
  const [failed, setFailed] = useState(false)
  const ratio = !fill && photo.shape ? { aspectRatio: shapeRatio[photo.shape] } : undefined
  const showImg = url && !failed

  return (
    <div className={`${/\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'} overflow-hidden ${className}`} style={{ ...ratio, ...style }}>
      {showImg ? (
        <img
          src={url}
          alt={photo.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
          style={{ objectPosition: photo.focus ?? '50% 50%' }}
        />
      ) : (
        <div
          className={`pending ${dark ? 'dark text-cream/70' : 'text-ink/60'} absolute inset-0 flex flex-col justify-between p-4 sm:p-5 ${imgClassName}`}
          role="img"
          aria-label={`Placeholder: ${photo.alt} (photo to be added)`}
        >
          <span className="eyebrow flex items-center gap-2 text-[.58rem] sm:text-[.62rem]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
            Pending asset{index !== undefined ? ` · ${String(index + 1).padStart(2, '0')}` : ''}
          </span>
          <span className="max-w-[18rem]">
            <span className="block text-[.7rem] uppercase tracking-[.18em] opacity-70">{label}</span>
            <span className="serif mt-1 block text-base leading-tight sm:text-xl">{photo.alt}</span>
          </span>
        </div>
      )}
    </div>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function SectionTag({ n, children, dark = false }: { n: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`eyebrow flex items-center gap-4 ${dark ? 'text-mist' : 'text-stone'}`} data-reveal="fade">
      <span className={dark ? 'text-gold' : 'text-ink'}>[ {n} ]</span>
      <span>
        {children}
        <span className="blink" aria-hidden>_</span>
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ HUD-style primitives */

/** Small mono tag. `solid` for the primary tag in a group. */
export function Chip({ children, solid = false, className = '' }: { children: ReactNode; solid?: boolean; className?: string }) {
  return (
    <span
      className={`mono inline-flex items-center whitespace-nowrap border px-2 py-[3px] text-[.6rem] leading-none ${
        solid ? 'border-gold bg-gold text-ink' : 'border-current/40'
      } ${className}`}
    >
      {children}
    </span>
  )
}

/** Label / value rows, e.g. EVENT: MILLION DOLLAR DEAL */
export function MetaList({ rows, className = '' }: { rows: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`mono grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-[.65rem] leading-snug ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="opacity-55">{k}:</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** "▪ NOW INVITING DELEGATES" status line. */
export function StatusLine({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mono flex items-center gap-2.5 text-[.65rem] ${className}`}>
      <span className="relative flex h-1.5 w-1.5" aria-hidden>
        <span className="absolute inset-0 animate-ping bg-gold opacity-60" />
        <span className="relative h-1.5 w-1.5 bg-gold" />
      </span>
      {children}
    </p>
  )
}

/** Caption row under a framed media item: LABEL ........ 01 */
export function FrameCaption({ label, index, className = '' }: { label: ReactNode; index: number; className?: string }) {
  return (
    <div className={`mono mt-3 flex items-baseline gap-3 text-[.62rem] ${className}`}>
      <span className="min-w-0 truncate">{label}</span>
      <span className="h-px flex-1 translate-y-[-2px] bg-current opacity-25" aria-hidden />
      <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
    </div>
  )
}

/**
 * Leader-line callout: a marker on the media, a line that climbs and runs out,
 * and a label at its end. Draws itself when scrolled into view.
 * x / y are percentages of the parent (which must be positioned).
 */
export function Callout({
  x, y, side = 'right', tags = [], title, className = '', small = false,
}: {
  small?: boolean
  x: number
  y: number
  side?: 'right' | 'left'
  tags?: ReactNode[]
  title: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const left = side === 'left'
  const on = inView
  const ease = 'ease-[cubic-bezier(.16,1,.3,1)]'
  return (
    <div ref={ref} className={`pointer-events-none absolute z-10 ${className}`} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden>
      {/* marker */}
      <span className={`absolute -left-[7px] -top-[7px] h-3.5 w-3.5 border border-current transition-transform duration-500 ${ease} ${on ? 'scale-100' : 'scale-0'}`}>
        <span className="absolute inset-[4px] bg-current" />
      </span>
      <div className={`absolute bottom-0 flex items-start ${left ? 'right-0 flex-row-reverse' : 'left-0'}`}>
        <svg className={`h-8 w-8 sm:h-14 sm:w-14 ${left ? '-scale-x-100' : ''}`} viewBox="0 0 100 100" preserveAspectRatio="none">
          <line
            x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" pathLength={1}
            strokeDasharray="1" strokeDashoffset={on ? 0 : 1}
            style={{ transition: 'stroke-dashoffset .6s cubic-bezier(.65,0,.35,1) .2s' }}
          />
        </svg>
        <span className={`h-px w-8 self-start bg-current transition-transform delay-700 duration-700 sm:w-20 ${ease} ${left ? 'origin-right' : 'origin-left'} ${on ? 'scale-x-100' : 'scale-x-0'}`} />
        <div
          className={`-translate-y-1/2 self-start px-3 transition-[opacity,transform] delay-1000 duration-700 ${ease} ${left ? 'text-right' : ''} ${
            on ? 'opacity-100' : 'translate-x-2 opacity-0'
          }`}
        >
          {tags.length > 0 && <div className={`mb-2 flex gap-1.5 ${left ? 'justify-end' : ''}`}>{tags.map((t, i) => <Chip key={i} solid={i === 0}>{t}</Chip>)}</div>}
          <p className={`thin whitespace-nowrap leading-none ${small ? 'text-[clamp(1.1rem,1.7vw,1.6rem)]' : 'text-[clamp(1.3rem,2.6vw,2.4rem)]'}`}>{title}</p>
        </div>
      </div>
    </div>
  )
}
