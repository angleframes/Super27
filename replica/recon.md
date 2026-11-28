# Recon map — SUPER 27 partner invitation

Scope: a single-page, five-section invitation site for Sterling Study Abroad's
"Million Dollar Deal — SUPER 27". We study the **design approach** of the
reference, not its content. Nothing (code, copy, imagery, logos) is taken from it.

## Sources

| source | url | what it gave us |
| --- | --- | --- |
| reference site (design approach only) | https://www.leoparpeix.com/ | pacing, type scale, motion language |
| brand site | https://www.sterlingstudyabroad.com/ | palette, font, logo form |
| invitation brief | user's master prompt | all copy (source of truth) |

## What the reference does well (patterns, not assets)

- Mostly empty, warm off-white canvas; a single ink colour; one bright accent used only on a pill CTA.
- Fixed micro-header: name, role, three nav links. Tiny UI type (~13px grotesk).
- Giant uppercase condensed display type that fills the width, revealed line by line with masks.
- Small editorial paragraphs in narrow columns, offset off-centre.
- Numbered index rows ("1  Project  (category)  Team of 3") — great model for the 7 benefits.
- Smooth (lerped) scroll, scroll-scrubbed reveals, long pauses of whitespace between ideas.
- "Scroll down" cue in body text, no arrow icons.

## Sterling brand (observed)

| token | value | note |
| --- | --- | --- |
| cream | #F7F5ED | site background |
| ink | #000 / near black | text |
| gold | #FFBA00 | "Register / Know more" buttons |
| teal | #00BDAB | secondary buttons |
| orange | #FF3B00 | "Free counselling" — not used here, too loud for an invitation |
| font | Outfit | body and headings |
| logo | origami bird mark + serif "Sterling" + spaced "STUDY ABROAD" | official file not supplied — slot left |

## Screen inventory (one page, five sections)

| ID | screen | how you get there | purpose | key components | states |
| --- | --- | --- | --- | --- | --- |
| S01 | Cinematic intro | load | impact | header, mask headline, bg media, scroll cue | media / no media, reduced motion, mobile |
| S02 | The experience | scroll / nav | proof via last event | headline reveal, cinematic clip reveal, video card + modal, horizontal gallery | pending assets, 1–N photos, video missing, mobile stacked |
| S03 | Official invitation | scroll / nav | the invitation itself | invitation card, details grid (TBC), audience note, CTA | TBC details, filled details |
| S04 | Why partner | scroll / nav | value proposition | numbered benefit rows, sticky image | photos / placeholders, mobile |
| S05 | RSVP + close | scroll / CTA | convert | form, validation, mailto handoff panel, copy fallback, footer, closing type | empty, invalid, ready-to-send, copied, copy failed |
| S06 | Video modal | play button in S02 | watch highlights | dialog, native controls, close/esc | no video → disabled |

## Flows

```
F01 Partner opens link from WhatsApp and confirms interest
    S01 -> S02 -> S03 (CTA) -> S05 form -> mail app opens -> partner presses Send
    happy path: 1 tap CTA + 3 fields + 1 tap submit + 1 tap Send
    edge: no mail app configured -> copy details fallback; invalid email; empty fields
F02 Partner watches last year's highlights
    S02 play -> S06 -> esc/close returns focus
    edge: video not supplied -> card shows "highlight film coming soon"
F03 Organiser updates media
    edit src/content/media.ts, drop files in public/assets/super27 -> rebuild
```

## Components

Header (desktop / mobile menu), Wordmark, RevealText (mask lines), Media (image
or placeholder, focal point), VideoModal, Gallery (pinned horizontal / stacked),
InvitationCard, BenefitRow, Field (text / email with error), Button (gold pill,
ghost), Toast/status panel, Footer.

## Data model (static content files, no database)

```
Event      name, edition, tagline, date|null, time|null, venue|null,
           expectedAudience {value, label, disclaimer}, rsvpEmail
           evidence: brief. confidence: high (TBC values are null by design)
Photo      src|null, alt, caption?, focus ("50% 40%"), ratio (landscape|portrait|square)
Video      src|null, poster|null, title
RsvpDraft  fullName, designation, institution, email?  (never stored; becomes a mailto)
```

## Cannot / will not clone

- The reference's projects, imagery, WebGL scenes, sound, copy, code — skip, not ours.
- Previous-event photos and video — not supplied; placeholders, clearly labelled.
- Official Sterling logo file — not supplied; text wordmark until replaced.
- Server-side RSVP — out of scope for a static site; mailto handoff, endpoint-ready module.

## Size

1 page, 5 sections + modal, 3 flows, no backend. **S** (a day or two).
Hard parts: pinned horizontal gallery that stays stable on iOS; masked type
that never clips at 320px; honest RSVP UX without a backend.

## Second reference — bricelab.dev/about (design approach only)

Adapted as original code:
- Preloader: % counter (ultralight, bottom-left), session code, corner-tick frame, thin progress bar → `Preloader.tsx`
- Fixed HUD: corner ticks, vertical scroll rail, `[ 02 / 05 ] SECTION` index, pointer X/Y readout, live clock + place → `Hud.tsx` (desktop only)
- Point-cloud 3D scene → lightweight canvas dot globe with gold Kerala hub and arcs to study destinations → `Globe.tsx`
- Bracketed mono labels with blinking cursor (Geist Mono), ultralight sans headlines (Outfit 200)
- Click-to-copy email block in RSVP

Skipped: "hold to enter" gate (friction + a11y for partners opening from WhatsApp), WebGPU scene, their copy/imagery.
