import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { event } from '../content/event'
import { gsap } from '../lib/motion'
import { scrollToId } from '../lib/scroll'
import {
  copyText, mailer, mailtoHref, plainText, RSVP_ENDPOINT, submitToEndpoint, validate,
  type RsvpData, type RsvpErrors,
} from '../lib/rsvp'
import { Arrow, Chip, Lines, SectionTag, StatusLine, Wordmark } from '../components/ui'

const FIELDS: { name: keyof RsvpData; label: string; type: string; auto: string; optional?: boolean }[] = [
  { name: 'fullName', label: 'Full name', type: 'text', auto: 'name' },
  { name: 'designation', label: 'Designation', type: 'text', auto: 'organization-title' },
  { name: 'institution', label: 'Institution / University name', type: 'text', auto: 'organization' },
  { name: 'email', label: 'Official email address', type: 'email', auto: 'email', optional: true },
]

type Status = 'idle' | 'ready' | 'sent-server'

/** SECTION 05 — Partner RSVP and closing */
export function Rsvp() {
  const root = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [data, setData] = useState<RsvpData>({ fullName: '', designation: '', institution: '', email: '' })
  const [errors, setErrors] = useState<RsvpErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [busy, setBusy] = useState(false)
  const [copyMsg, setCopyMsg] = useState('')

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.rsvp-form > *', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: '.rsvp-form', start: 'top 80%' },
      })
      // closing: the giant wordmark rises out of the footer
      gsap.fromTo('.close-char', { yPercent: 100 }, {
        yPercent: 0, ease: 'none', stagger: 0.05,
        scrollTrigger: { trigger: '.close-type', start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
      })
      gsap.fromTo('.close-fill', { clipPath: 'inset(0 100% 0 0)' }, {
        clipPath: 'inset(0 0% 0 0)', ease: 'none',
        scrollTrigger: { trigger: '.close-type', start: 'top 70%', end: 'bottom bottom', scrub: 0.8 },
      })
    }, root)
    return () => mm.revert()
  }, [])

  const update = (k: keyof RsvpData, v: string) => {
    setData((d) => ({ ...d, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(data)
    setErrors(errs)
    const first = FIELDS.find((f) => errs[f.name])
    if (first) {
      document.getElementById(`rsvp-${first.name}`)?.focus()
      return
    }
    setCopyMsg('')

    // A backend can be plugged in later; we only claim success if it accepted the data.
    if (RSVP_ENDPOINT) {
      setBusy(true)
      try {
        if (await submitToEndpoint(data)) {
          setStatus('sent-server')
          return
        }
      } catch {
        /* fall back to email */
      } finally {
        setBusy(false)
      }
    }

    setStatus('ready')
    mailer.open(mailtoHref(data))
    requestAnimationFrame(() => panel.current?.focus())
  }

  const [addrCopied, setAddrCopied] = useState(false)
  const copyAddress = async () => {
    if (await copyText(event.rsvpEmail)) {
      setAddrCopied(true)
      setTimeout(() => setAddrCopied(false), 2200)
    }
  }

  const copy = async (what: 'details' | 'address') => {
    const ok = await copyText(what === 'details' ? plainText(data) : event.rsvpEmail)
    setCopyMsg(
      ok
        ? what === 'details'
          ? `Copied. Paste it into a new email to ${event.rsvpEmail} and send.`
          : 'Email address copied.'
        : 'Copying is blocked on this device. Please select the text below and copy it manually.',
    )
  }

  return (
    <section id="rsvp" ref={root} aria-labelledby="rsvp-title" className="on-dark relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 pb-20 pt-24 sm:px-8 md:pt-40 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionTag n="05" dark>Partner RSVP</SectionTag>
          <StatusLine className="mt-5 text-mist">Now inviting delegates · Responses by email</StatusLine>
          <h2 id="rsvp-title" className="sr-only">Be Part of SUPER 27</h2>
          <Lines
            ariaHidden
            className="display mt-10 block text-[clamp(3.6rem,11vw,10.5rem)]"
            lines={['Be part of', <>Super <span className="text-gold">27</span></>]}
          />
          <p className="serif mt-8 text-[clamp(1.6rem,3vw,2.4rem)] italic text-gold-soft" data-reveal="fade">
            Let’s create opportunities together.
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-mist" data-reveal="fade">
            Share a few details and we will prepare a confirmation email to our partnerships team.
          </p>
          <div className="mt-12" data-reveal="fade">
            <p className="eyebrow text-mist">[ Direct email ]</p>
            <a href={`mailto:${event.rsvpEmail}`} className="thin ulink mt-3 inline-block break-all text-[clamp(1.5rem,3vw,2.4rem)] text-cream">
              {event.rsvpEmail}
            </a>
            <button type="button" onClick={copyAddress} className="mono mt-3 flex min-h-11 items-center gap-2 text-[.65rem] text-mist transition-colors hover:text-gold">
              {addrCopied ? 'Copied ✓' : 'Click to copy ⧉'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pt-24">
          {status === 'sent-server' ? (
            <div className="border border-line-dark p-8" role="status" tabIndex={-1}>
              <p className="eyebrow text-gold">Received</p>
              <p className="serif mt-4 text-4xl">Thank you, {data.fullName.split(' ')[0]}.</p>
              <p className="mt-4 text-mist">Your interest has been received. Our team will be in touch.</p>
            </div>
          ) : (
            <form className="rsvp-form space-y-8" onSubmit={onSubmit} noValidate>
              <div className="flex flex-wrap gap-1.5 text-mist" aria-hidden>
                <Chip solid>3 required fields</Chip>
                <Chip>Email optional</Chip>
                <Chip>About a minute</Chip>
              </div>
              {FIELDS.map((f) => (
                <div key={f.name} className="field">
                  <label htmlFor={`rsvp-${f.name}`} className="eyebrow flex justify-between text-mist">
                    <span>{f.label}</span>
                    {f.optional ? <span className="normal-case tracking-normal">Optional</span> : <span className="sr-only">(required)</span>}
                  </label>
                  <input
                    id={`rsvp-${f.name}`}
                    name={f.name}
                    type={f.type}
                    autoComplete={f.auto}
                    inputMode={f.type === 'email' ? 'email' : undefined}
                    required={!f.optional}
                    value={data[f.name]}
                    onChange={(e) => update(f.name, e.target.value)}
                    aria-invalid={errors[f.name] ? true : undefined}
                    aria-describedby={errors[f.name] ? `rsvp-${f.name}-err` : undefined}
                  />
                  {errors[f.name] && (
                    <p id={`rsvp-${f.name}-err`} className="mt-2 text-sm text-[#ff9b7a]">{errors[f.name]}</p>
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center">
                <button type="submit" className="btn-gold justify-center" disabled={busy}>
                  {busy ? 'Sending…' : 'Confirm My Interest'} <Arrow />
                </button>
                <p className="text-sm leading-snug text-mist sm:max-w-[18rem]">
                  Opens your email app with a pre-written message. Your interest is confirmed once you send it.
                </p>
              </div>
            </form>
          )}

          {status === 'ready' && (
            <div ref={panel} tabIndex={-1} className="mt-12 border border-gold/50 p-6 outline-none sm:p-8" aria-live="polite">
              <p className="eyebrow text-gold">One last step</p>
              <p className="serif mt-3 text-3xl leading-tight">Please send the email to complete your confirmation.</p>
              <p className="mt-3 text-mist">
                Your email app should have opened with the message ready. Nothing has been sent yet — your confirmation is only complete once you press Send.
                If no email app opened, copy the details below and email them to <span className="text-cream">{event.rsvpEmail}</span>.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={mailtoHref(data)} className="btn-ghost text-cream"><span>Open email again</span></a>
                <button type="button" onClick={() => copy('details')} className="btn-ghost text-cream"><span>Copy email details</span></button>
                <button type="button" onClick={() => copy('address')} className="btn-ghost text-cream"><span>Copy address</span></button>
              </div>
              <p className="mt-4 min-h-[1.25rem] text-sm text-gold-soft" role="status">{copyMsg}</p>
              <details className="mt-2 text-sm text-mist">
                <summary className="cursor-pointer py-2 text-cream">Show the message</summary>
                <pre className="mt-3 max-h-72 select-all overflow-auto whitespace-pre-wrap break-words border-l border-line-dark pl-4 font-sans leading-relaxed">{plainText(data)}</pre>
              </details>
            </div>
          )}
        </div>
      </div>

      {/* full-width action bands */}
      <nav aria-label="Next steps" className="mt-6 border-t border-line-dark">
        {[
          { label: 'Confirm interest', sub: 'Fill in the form', cls: 'bg-gold text-ink', onClick: () => document.getElementById('rsvp-fullName')?.focus() },
          { label: 'Email directly', sub: event.rsvpEmail, cls: 'bg-cream text-ink', href: `mailto:${event.rsvpEmail}` },
          { label: 'Read the invitation', sub: 'Back to section 03', cls: 'bg-ink-2 text-cream', onClick: () => scrollToId('invitation') },
        ].map((b) => {
          const inner = (
            <span className="mx-auto flex max-w-[1600px] items-center gap-[.25em] px-5 py-6 text-[clamp(2.8rem,9vw,8rem)] sm:px-8 sm:py-8">
              <Arrow className="!h-[.6em] !w-0 shrink-0 opacity-0 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:!w-[.8em] group-hover:opacity-100 group-focus-visible:!w-[.8em] group-focus-visible:opacity-100" />
              <span className="display leading-[.85]">{b.label}</span>
              <span className="mono ml-auto hidden pr-[.3em] text-right text-[.65rem] opacity-70 md:block">{b.sub}</span>
              <Arrow className="!h-[.6em] !w-[.8em] shrink-0 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:!w-0 group-hover:opacity-0 group-focus-visible:!w-0 group-focus-visible:opacity-0" />
            </span>
          )
          return b.href ? (
            <a key={b.label} href={b.href} className={`group block ${b.cls}`}>{inner}</a>
          ) : (
            <button key={b.label} type="button" onClick={b.onClick} className={`group block w-full text-left ${b.cls}`}>{inner}</button>
          )
        })}
      </nav>

      {/* closing */}
      <div className="close-type relative mx-auto max-w-[1600px] overflow-hidden px-3 pt-8 sm:px-6" aria-hidden>
        <div className="relative">
          <p className="display flex justify-between whitespace-nowrap text-[clamp(5rem,26vw,28rem)] leading-[.8] text-transparent [-webkit-text-stroke:1px_#3a372d]">
            {'SUPER27'.split('').map((c, i) => <span key={i} className="line"><span className="close-char line-inner">{c}</span></span>)}
          </p>
          <p className="close-fill display absolute inset-0 flex justify-between whitespace-nowrap text-[clamp(5rem,26vw,28rem)] leading-[.8] text-gold">
            {'SUPER27'.split('').map((c, i) => <span key={i} className="line"><span className="close-char line-inner">{c}</span></span>)}
          </p>
        </div>
      </div>

      <footer className="mx-auto max-w-[1600px] border-t border-line-dark px-5 py-10 text-sm text-mist sm:px-8 md:pb-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="text-cream"><Wordmark /></div>
          <div className="space-y-1">
            <p className="text-cream">{event.fullName}</p>
            <p>{event.tagline.join(' | ')}</p>
          </div>
          <div className="space-y-1">
            <a className="ulink block text-cream" href={`mailto:${event.rsvpEmail}`}>{event.rsvpEmail}</a>
            {event.website && <a className="ulink block" href={event.website} target="_blank" rel="noopener">sterlingstudyabroad.com</a>}
          </div>
          <button type="button" onClick={() => scrollToId('top')} className="ulink self-start md:self-auto">Back to top ↑</button>
        </div>
        <p className="mt-10 text-xs">© {new Date().getFullYear()} {event.organiser}. All rights reserved.</p>
      </footer>
    </section>
  )
}
