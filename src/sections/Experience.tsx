import { useLayoutEffect, useRef, useState } from 'react'
import { assetUrl, previousEvent } from '../content/media'
import { gsap } from '../lib/motion'
import { Callout, Chip, FrameCaption, Lines, Media, MetaList, SectionTag } from '../components/ui'
import { Ticks } from '../components/Preloader'
import { event } from '../content/event'
import { VideoModal } from '../components/VideoModal'

/** resting spot of each card on the pile: x/y offset (px) and rotation (deg) */
const REST = [
  { x: -34, y: 6, r: -6 },
  { x: 30, y: -14, r: 5 },
  { x: -10, y: 16, r: -2.5 },
  { x: 38, y: 8, r: 7 },
  { x: -40, y: -10, r: -4.5 },
  { x: 12, y: 4, r: 2 },
]

/** SECTION 02 — The experience / last year's highlights */
export function Experience() {
  const root = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)
  const film = previousEvent.highlightVideo
  const hasFilm = Boolean(film.src)
  const poster = assetUrl(film.poster)
  const photos = previousEvent.photos
  const meta = [previousEvent.title, previousEvent.year].filter(Boolean).join(' · ')

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // cinematic feature reveal: an angled wedge opens from the lower right to full bleed
      gsap.fromTo(
        '.xp-feature',
        { clipPath: 'polygon(100% 58%, 100% 58%, 100% 100%, 38% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'power1.inOut',
          scrollTrigger: { trigger: '.xp-feature-wrap', start: 'top 92%', end: 'top 5%', scrub: 0.6 },
        },
      )
      gsap.fromTo(
        '.xp-feature-img',
        { scale: 1.25 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: '.xp-feature-wrap', start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.fromTo(
        '.xp-film-frame',
        { scale: 0.9, opacity: 0.4 },
        { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.xp-film', start: 'top 90%', end: 'top 35%', scrub: 0.6 } },
      )
    }, root)

    // flying card stack: section pins, each frame flies in tilted and lands on the pile
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.xp-card')
      if (cards.length === 0) return
      const n = cards.length
      const f = () => Math.min(1, window.innerWidth / 1000) // tighter pile on small screens
      gsap.set(cards, { xPercent: -50, yPercent: -50 })
      cards.forEach((c, i) => {
        const side = i % 2 === 0 ? -1 : 1
        if (i === 0) gsap.set(c, { x: () => REST[0].x * f(), y: 40, rotation: REST[0].r, opacity: 0 })
        else gsap.set(c, { x: () => side * window.innerWidth * 1.05, y: () => window.innerHeight * 0.15, rotation: side * -22 })
      })
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 0.75 * n}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => setFrame(Math.min(n - 1, Math.floor(self.progress * n * 1.08))),
        },
      })
      tl.to(cards[0], { y: REST[0].y, opacity: 1, duration: 0.6 })
      for (let i = 1; i < n; i++) {
        const r = REST[i % REST.length]
        tl.to(cards[i], { x: () => r.x * f(), y: r.y, rotation: r.r, duration: 1 }, '+=0.15')
          .to(cards.slice(0, i), { scale: (k) => 1 - (i - k) * 0.025, duration: 1 }, '<')
      }
      tl.to({}, { duration: 0.6 }) // hold on the finished pile
    }, root)

    return () => mm.revert()
  }, [])

  return (
    <section id="experience" ref={root} aria-labelledby="xp-title" className="relative bg-cream text-ink">
      {/* intro */}
      <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-24 sm:px-8 md:pb-24 md:pt-40">
        <SectionTag n="02">The experience{meta ? ` · ${meta}` : ''}</SectionTag>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <Lines
            as="h2"
            id="xp-title"
            className="thin text-[clamp(2.6rem,7.4vw,7.5rem)] leading-[.95] md:col-span-9"
            lines={['An experience', <>that brings <span className="text-gold">opportunities</span></>, 'together']}
          />
          <div className="md:col-span-3 md:pb-3" data-reveal="fade">
            <p className="max-w-sm text-lg leading-relaxed text-stone">
              A glimpse into the connections, conversations, and possibilities created at our previous events.
            </p>
            <MetaList
              className="mt-8 text-ink"
              rows={[
                ['Event', event.title],
                ['Edition', event.edition],
                ['For', 'Universities & institutions'],
                ['Students from', 'Kerala & neighbouring states'],
              ]}
            />
          </div>
        </div>
      </div>

      {/* cinematic full-width reveal */}
      <figure className="xp-feature-wrap relative">
        <div className="xp-feature relative h-[72svh] overflow-hidden md:h-[92svh]">
          <Media photo={previousEvent.feature} fill className="absolute inset-0" imgClassName="xp-feature-img !p-[12%]" label="Feature photo — event floor" />
          <Callout
            x={36}
            y={62}
            className={previousEvent.feature.src ? 'text-cream [text-shadow:0_1px_12px_rgba(0,0,0,.45)]' : 'text-ink'}
            tags={['Previous event', ...(previousEvent.year ? [previousEvent.year] : [])]}
            title={previousEvent.feature.caption ?? 'The event floor'}
          />
        </div>
        <figcaption className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <FrameCaption label={[previousEvent.feature.caption ?? 'The event floor', meta].filter(Boolean).join(' · ')} index={0} className="text-stone" />
        </figcaption>
      </figure>

      {/* highlight film */}
      <div className="xp-film mx-auto grid max-w-[1600px] gap-10 px-5 py-24 sm:px-8 md:grid-cols-12 md:items-center md:py-36">
        <div className="md:col-span-4">
          <p className="eyebrow text-stone" data-reveal="fade">The highlight film</p>
          <Lines as="h3" className="thin mt-4 text-[clamp(2rem,4vw,3.6rem)] leading-[1]" lines={['Feel the room', 'before you enter it.']} />
          <p className="mt-6 max-w-sm leading-relaxed text-stone" data-reveal="fade">
            {hasFilm
              ? 'Watch moments from our previous event: the delegates, the desks and the students they met.'
              : 'The highlight film from our previous event will be added here.'}
          </p>
        </div>
        <div className="md:col-span-8">
          <button
            type="button"
            onClick={() => hasFilm && setVideoOpen(true)}
            disabled={!hasFilm}
            className="xp-film-frame group relative block aspect-video w-full overflow-hidden rounded-[6px] bg-ink text-left text-cream disabled:cursor-default"
            aria-label={hasFilm ? `Play: ${film.title}` : 'Highlight film — pending asset'}
          >
            {poster ? (
              <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
            ) : hasFilm ? (
              // no poster supplied: show the film's own first frame
              <video src={`${assetUrl(film.src)}#t=0.5`} muted playsInline preload="metadata" aria-hidden tabIndex={-1} className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80" />
            ) : (
              <span className="pending dark absolute inset-0" aria-hidden />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-gold text-ink transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-disabled:bg-cream/15 group-disabled:text-cream sm:h-28 sm:w-28">
                <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden><path d="M2 1.5v21L21 12z" fill="currentColor" /></svg>
              </span>
            </span>
            <Ticks inset="inset-3 sm:inset-4" className="text-cream/70" />
            <span className="absolute left-5 top-5 flex gap-1.5 sm:left-7 sm:top-7">
              <Chip solid>Highlight film</Chip>
              <Chip className="text-cream">{hasFilm ? 'Play ▸' : 'Pending asset'}</Chip>
            </span>
            <span className="absolute bottom-4 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
              <span className="thin text-2xl sm:text-4xl">{film.title}</span>
            </span>
          </button>
        </div>
      </div>

      {/* gallery: flying card stack (pinned); plain grid when motion is reduced */}
      <div ref={pin} className="relative overflow-hidden bg-cream motion-safe:h-[100svh]">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between px-5 pb-8 pt-6 sm:px-8 motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-20 motion-safe:z-10 motion-safe:pt-0">
          <p className="eyebrow text-stone">Moments from the floor</p>
          <p className="eyebrow tabular-nums text-stone" aria-hidden>
            <span className="text-ink">{String(frame + 1).padStart(2, '0')}</span> / {String(photos.length).padStart(2, '0')}
          </p>
        </div>
        <ul
          aria-label="Previous event photographs"
          className="grid grid-cols-1 gap-10 px-5 pb-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 motion-safe:block motion-safe:p-0"
        >
          {photos.map((p, i) => {
            const shape = p.shape ?? 'landscape'
            const ratio = shape === 'portrait' ? 3 / 4 : shape === 'square' ? 1 : 4 / 3
            return (
              <li
                key={i}
                className="xp-card motion-safe:absolute motion-safe:left-1/2 motion-safe:top-[54%] motion-safe:will-change-transform"
                style={{ zIndex: i + 1, ['--w' as string]: `min(84vw, calc(min(58svh, 540px) * ${ratio}))` }}
              >
                <figure className="bg-paper p-2 shadow-[0_30px_70px_-30px_rgba(13,13,11,.55),0_2px_6px_rgba(13,13,11,.08)] sm:p-3 motion-safe:w-[var(--w)]">
                  <div className="relative overflow-hidden" style={{ aspectRatio: String(ratio) }}>
                    <Media photo={p} fill index={i} dark={i % 3 === 1} className="absolute inset-0" />
                    <Ticks inset="inset-2" className="z-10 text-cream mix-blend-difference" />
                  </div>
                  <figcaption>
                    <FrameCaption label={p.caption ?? 'Frame'} index={i} className="text-stone" />
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} video={film} />
    </section>
  )
}
