# Recon map — bricelab.dev (design reference for SUPER 27)

## Scope

| question | answer |
| --- | --- |
| app / platform | bricelab.dev — web, desktop + mobile browser |
| slice | the presentation layer: loader → gate → 3D work carousel → project case study → about/contact. Not the 3D scenes themselves. |
| who for | Sterling Study Abroad's SUPER 27 partner invitation (`~/super27`). Patterns only — no content, scenes, models, copy or code taken. |

Terms: public portfolio, no account, nothing behind a login. Read at human speed in the built-in browser.
Screenshots: the browser tool returns images to the session only; none saved to `screens/` (folder kept for manual captures).

## Sources

| source | url | gave |
| --- | --- | --- |
| about | https://www.bricelab.dev/about | contact block, bio, label/value lists |
| work index | https://www.bricelab.dev/ | 3D carousel, callout label, index nav |
| case study | https://www.bricelab.dev/work/shield-tower | sticky info column + framed media stack |
| case study | https://www.bricelab.dev/work/map | same template, 4 frames — template is data-driven |
| mobile (375×812 emulated) | https://www.bricelab.dev/ | loader took ~15s to reach 100% |

No help docs, pricing, changelog or API — it is a portfolio.

## Screen inventory

| ID | screen | route / how | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Loader | any route, first load | mask asset download | big % counter (bottom-left), session code, frame with square corner nodes, thin bar, dotted wireframe cube | 3% → 100%, mobile (slow) |
| S02 | Entry gate | after S01 | ritual / unlock audio+scene | "HOLD TO ENTER THE LAB_" with blinking cursor, dotted cube, 3D floor | idle, holding (fills) |
| S03 | Work index | `/` | browse projects in 3D | full-bleed 3D scene, leader-line callout (tags `INTERACTIVE 3D | 2025`, title, `→ VIEW PROJECT`), `»` next arrow, `[ INDEX ]` list with `▪` active marker, `GET IN TOUCH →` outlined button | per-project scene swap (~1s crossfade) |
| S04 | Case study | `/work/:slug` | explain one project | `← TO INDEX`, sticky left column (thin headline, para, CLIENT/ROLE/YEAR label-value list, outlined tag chips, `LIVE SITE ↗`), right column of framed media with caption + number (`HERO 01`), "Got a project like this in mind?" + `START A PROJECT →`, next-project card | 3 or 4 frames |
| S05 | About / contact | `/about` | convert | `▪ AVAILABLE FOR…` status dot, thin 2-line headline, `[ EMAIL ]` big address + `CLICK TO COPY ⧉`, `[ X ]` handle + `SEND A DM ↗`, `[ WHO ]` bio, SERVICES / BRANDS label-value lists | copied |
| S06 | Global HUD | every screen after S02 | orientation | `[ NAV ]` + `[ INDEX ]` mono lists top-left, tagline top-centre, vertical scroll rail left, `X 0.500 · Y 0.500` pointer readout, live clock + place bottom-right | pointer moving |

## Flows

```
F01 Visitor contacts Brice
    S01 -> S02 (hold ~1–2s) -> S03 -> GET IN TOUCH / About -> S05 -> copy email
    happy path: hold + 2 clicks + copy = 4 actions, after a 5–15s load
    edge: no mouse (touch hold), slow network (mobile 15s), copy blocked
F02 Visitor reads a case study
    S03 -> index item or » -> VIEW PROJECT -> S04 -> scroll frames -> NEXT PROJECT (loops)
F03 Returning visitor deep-links /work/map
    S01 -> S02 -> S04 directly (gate still shown)
```

Number to beat for SUPER 27: invitation readable in **0 actions** and < 3s; RSVP in 3 fields + 1 tap.

## Components

| component | variants / states | screens | SUPER 27 equivalent |
| --- | --- | --- | --- |
| Bracket label `[ X ]` + blinking `_` | gold / grey | all | `SectionTag`, eyebrow — **done** |
| % loader with frame corners | counting, done | S01 | `Preloader` — **done** |
| Hold-to-enter | idle, holding, released early | S02 | skipped (friction, a11y) |
| HUD (rail, pointer XY, clock+place, nav/index lists) | active item `▪` | S06 | `Hud` — **done, minus index list** |
| Leader-line callout (dot → elbow line → tag chips + title + link) | per item | S03 | **missing** — fits Experience photos / Why-partner panel |
| Outlined tag chips | filled (primary) / outline | S04 | **missing** — invitation details, film card |
| Label/value list (`CLIENT: …`) | 1–3 rows | S04, S05 | **missing** — invitation Date/Time/Venue could use it |
| Framed media w/ caption + index (`HERO … 01`) and corner ticks | — | S04 | partly (gallery captions) — **frame + ticks missing** |
| Sticky info column + scrolling media column | — | S04 | Why-partner uses sticky photo — inverse layout |
| Status dot line `▪ AVAILABLE FOR…` | — | S05 | **missing** — e.g. `▪ NOW INVITING DELEGATES` |
| Copy-to-clipboard email | idle / copied | S05 | **done** |
| Outlined CTA button with arrow | hover | S03, S04 | `btn-ghost` exists |
| Next-item card | — | S04 | n/a (single page) |
| 3D scene | per project | S03 | canvas dot globe — **done (lightweight)** |

## Inferred data model (static content, no backend seen)

```
Project   slug, title, tags[] (category, year), headline, summary,
          client, role, year, live_url, stack_tags[],
          frames[] {label, index, media}, next_slug
          evidence: S03 callout, S04 meta list + frame captions, /work/:slug routes
          confidence: high (two case studies share the template, frame count varies)
Profile   status_line, headline, email, x_handle, bio, services[], brands[], location, timezone
          evidence: S05, HUD clock "RÉUNION ISLAND"
          confidence: high
```

Maps directly onto SUPER 27's `event.ts` / `media.ts` pattern; nothing new needed.

## Cannot / will not take

| item | reason |
| --- | --- |
| 3D scenes, models, shaders, textures | their work, licensed/owned; also too heavy for WhatsApp traffic |
| Copy, project names, bio | theirs |
| Fonts PP Supply Sans | commercial licence — substituted Outfit 200 |
| Hold-to-enter gate | not ownership — rejected on UX: blocks partners, fails keyboard/screen-reader |
| 5–15s preload | anti-pattern for this audience; SUPER 27 caps at ~3s |

## Size

6 screens, 3 flows, 2 entities. For SUPER 27 only the pattern layer applies: **S**.
Hard parts: (1) leader-line callouts that stay attached through responsive layout, (2) keeping HUD legible over photos once real media arrives, (3) not drifting into a heavy 3D load.
