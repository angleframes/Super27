import { useLayoutEffect, useRef, useState } from 'react'
import { benefits } from '../content/event'
import { benefitPhotos } from '../content/media'
import { gsap, ScrollTrigger } from '../lib/motion'
import { Callout, Lines, Media, SectionTag } from '../components/ui'

const pad = (n: number) => String(n).padStart(2, '0')

/** SECTION 04 — Why partner with SUPER 27 */
export function WhyPartner() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // which benefit is in the reading zone (works with or without motion)
      gsap.utils.toArray<HTMLElement>('.wp-row').forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    }, root)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.wp-row').forEach((row) => {
        gsap.fromTo(
          row.querySelectorAll('.wp-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: row, start: 'top 82%' } },
        )
      })
    }, root)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  return (
    <section id="why-partner" ref={root} aria-labelledby="wp-title" className="relative bg-cream text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-24 sm:px-8 md:pt-40">
        <SectionTag n="04">Why partner with SUPER 27</SectionTag>
        <h2 id="wp-title" className="sr-only">Where partnerships create possibilities</h2>
        <Lines
          ariaHidden
          className="display mt-10 block text-[clamp(3.4rem,12.5vw,13rem)]"
          lines={['Where partnerships', <><span className="text-gold">create</span> possibilities</>]}
        />
        <p className="mt-8 max-w-md text-lg leading-relaxed text-stone md:ml-[50%]" data-reveal="fade">
          Seven ways SUPER 27 works for your institution — before, during and after the event.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-x-16 px-5 pb-24 sm:px-8 md:pb-40 lg:grid-cols-12">
        {/* sticky photo panel (desktop) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[12vh] h-[76vh] overflow-hidden rounded-[4px]">
            {benefitPhotos.map((p, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-[clip-path,opacity] duration-[1.1s] ease-[cubic-bezier(.16,1,.3,1)]"
                style={{
                  clipPath: i <= active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
                  opacity: i < active - 1 ? 0 : 1,
                  zIndex: i,
                }}
                aria-hidden={i !== active}
              >
                <Media photo={p} fill index={i} dark={i % 2 === 1} label="Benefit photo" className="h-full w-full" />
              </div>
            ))}
            <Callout
              key={active}
              x={14}
              y={70}
              small
              className={benefitPhotos[active]?.src || active % 2 === 1 ? 'text-cream [text-shadow:0_1px_12px_rgba(0,0,0,.45)]' : 'text-ink'}
              tags={[`${pad(active + 1)} / ${pad(benefits.length)}`, 'Benefit']}
              title={benefits[active].title}
            />
          </div>
        </div>

        {/* numbered editorial index */}
        <ol className="lg:col-span-7">
          {benefits.map((b, i) => (
            <li
              key={b.title}
              className={`wp-row border-t border-line py-10 transition-opacity duration-700 md:py-14 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center ${
                i === active ? 'lg:opacity-100' : 'lg:opacity-35'
              }`}
            >
              <div className="wp-anim flex items-baseline gap-5">
                <span className="mono text-xs tabular-nums text-stone">[ {pad(i + 1)} ]</span>
                <span className="h-px flex-1 bg-line" aria-hidden />
              </div>
              <h3 className="wp-anim thin mt-5 text-[clamp(2.2rem,5.2vw,4.8rem)] leading-[1]">{b.title}</h3>
              <p className="wp-anim mt-5 max-w-md text-lg leading-relaxed text-stone">{b.body}</p>
              {i % 3 === 0 && (
                <Media photo={benefitPhotos[i] ?? benefitPhotos[0]} index={i} label="Benefit photo" className="wp-anim mt-8 aspect-[16/10] rounded-[4px] lg:hidden" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
