/**
 * RSVP — kept separate from the UI so a real endpoint can be added later.
 *
 * Today the site is static, so a response is delivered by the partner's own
 * email app (mailto). Nothing is "submitted" until they press Send there.
 *
 * To add a backend later: implement `submitToEndpoint` (e.g. a form service or
 * your own API), set RSVP_ENDPOINT, and the form will use it first.
 */
import { event } from '../content/event'

export const RSVP_ENDPOINT: string | null = null

/** How the mail app is opened. Kept as an object so tests can replace it. */
export const mailer = {
  open(href: string) {
    window.location.href = href
  },
}

export interface RsvpData {
  fullName: string
  designation: string
  institution: string
  email: string
}

export type RsvpErrors = Partial<Record<keyof RsvpData, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(d: RsvpData): RsvpErrors {
  const e: RsvpErrors = {}
  if (d.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (d.designation.trim().length < 2) e.designation = 'Please enter your designation.'
  if (d.institution.trim().length < 2) e.institution = 'Please enter your institution or university.'
  if (d.email.trim() && !EMAIL_RE.test(d.email.trim())) e.email = 'This email address does not look right.'
  return e
}

export function emailSubject(d: RsvpData) {
  return `Partner interest: ${event.fullName} — ${d.institution.trim()}`
}

export function emailBody(d: RsvpData) {
  return [
    'Dear Sterling Study Abroad team,',
    '',
    `I would like to confirm my institution's interest in participating in ${event.fullName}.`,
    '',
    `Full name: ${d.fullName.trim()}`,
    `Designation: ${d.designation.trim()}`,
    `Institution / University: ${d.institution.trim()}`,
    `Official email: ${d.email.trim() || 'Not provided'}`,
    '',
    'Please share the event details and next steps when available.',
    '',
    'Kind regards,',
    d.fullName.trim(),
  ].join('\n')
}

/** RFC 6068 mailto: every part encoded, line breaks as %0D%0A. */
export function mailtoHref(d: RsvpData) {
  const enc = (s: string) => encodeURIComponent(s).replace(/%0A/g, '%0D%0A')
  return `mailto:${event.rsvpEmail}?subject=${enc(emailSubject(d))}&body=${enc(emailBody(d))}`
}

export function plainText(d: RsvpData) {
  return `To: ${event.rsvpEmail}\nSubject: ${emailSubject(d)}\n\n${emailBody(d)}`
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

/** Placeholder for a future backend. Returns true only if the server accepted it. */
export async function submitToEndpoint(d: RsvpData): Promise<boolean> {
  if (!RSVP_ENDPOINT) return false
  const res = await fetch(RSVP_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...d, event: event.fullName }),
  })
  return res.ok
}
