# Recon map — monument.tv (design reference for SUPER 27)

## Scope

| question | answer |
| --- | --- |
| app / platform | monument.tv — TV production studio marketing site, web |
| slice | home page presentation: loader → split hero → video montage → wedge transitions → about → team → press → contact bands → footer. Inner pages (work, team, casting) not needed. |
| who for | SUPER 27 partner invitation (`~/super27`). Patterns only — no footage, photos, logo, network logos, copy, colours or code taken. |

Terms: public marketing site, no login. Cookie banner answered with **Decline** (non-essential off). Read at human speed in the built-in browser.
Screenshots: browser tool returns images to the session only; none written to `screens/`.

## Sources

| source | url | gave |
| --- | --- | --- |
| home (desktop) | https://monument.tv/ | every pattern below |
| menu overlay | https://monument.tv/ (≡ button) | slide-out nav panel |
| home (375×812 emulated) | https://monument.tv/ | stayed on blank red loader screen ~20s, no text — emulation only, unverified on device |

## Screen inventory (home is one long page; IDs are its scenes)

| ID | scene | how | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Loader | first load | brand + asset load | centred logo, `Loading` left / `NN%` right, angled contour lines rising from bottom, colour shift dark→bright | 52% → 100% |
| S02 | Split hero | after loader | impact | 3 diagonal panels (solid / video / patterned), giant condensed headline running across panels, its colour flips per panel; big arrow glyph; serif intro paragraph | with video, cookie banner over |
| S03 | Video montage | scroll | show the work | pinned full-bleed clips swapping on scroll | — |
| S04 | Wedge transition → statement | scroll | change chapter | angled panel slides in from right over video, giant headline "MAJOR STORIES WELL-TOLD." + ©, serif lead + small body + filled CTA, network logo row | mid-wipe, settled |
| S05 | Wedge reveal → landscape | scroll | place | triangular wedge opens from lower-right, grows to full-bleed photo | mid-wipe, full |
| S06 | Place statement | scroll | identity | giant headline set vertically (rotated 90°), serif lead, angled scrolling text ribbon crossing the image, outlined © badge, small body, outlined CTA | — |
| S07 | Team | scroll | people | huge tone-on-tone headline (dark on deep red), numbered name/role list overlaid, active row brightens with scroll, dark pill CTA | rows 1–6 cycle |
| S08 | Press | scroll | proof | light section, two-line giant headline offset, icon mark, intro + 2 image cards (title + date), CTA | — |
| S09 | Contact bands | scroll | convert | 3 full-width colour bands, giant word + arrow; hover slides arrow to left of word | idle, hover |
| S10 | Footer | end | info | giant logo, address, explore + follow lists, big email, contour lines bg, copyright/privacy | — |
| S11 | Menu panel | ≡ in sidebar | nav | panel slides out from left rail, giant stacked links, small social list; ≡ becomes × | open |
| S12 | Global chrome | always | orientation | fixed left rail: logo, ≡, vertical `SCROLL FOR MORE`, rail fill = scroll progress; right edge vertical clock `12:39 AM MT` + tagline | — |
| S13 | Cookie banner | first visit | consent | Accept all / Decline / Manage, Learn more | open, dismissed |

## Flows

```
F01 Producer/network wants to contact
    S01 -> S02 ... scroll ... S09 -> CONTACT band -> (contact page)
    happy path: wait for loader + long scroll + 1 click, or ≡ -> link (2 clicks)
F02 Visitor pitches an idea      S09 PITCH US band (1 click after scroll)
F03 Visitor wants casting        S09 CASTING band, or ≡ -> CASTING
edge: mobile loader observed stuck (emulation), cookie banner covers lower-right of hero
```

Number to beat for SUPER 27: invitation visible without waiting; 1 tap from any scroll position to RSVP.

## Components

| component | variants / states | scenes | SUPER 27 status |
| --- | --- | --- | --- |
| % loader (label left, % right, logo centre) | counting | S01 | have (different layout) |
| Diagonal multi-panel hero, headline colour flips per panel | — | S02 | **missing** — needs a real hero photo to pay off |
| Pinned video montage | — | S03 | missing — no footage yet |
| Angled wedge (polygon clip) transition | wipe-in, grow-to-full | S04, S05 | **missing** — have rectangular inset reveal |
| Giant statement + serif lead + small body + CTA | — | S04, S06 | similar exists |
| Rotated vertical headline | — | S06 | missing |
| Angled scrolling text ribbon (marquee) | — | S06 | **missing** — good for the tagline |
| Outlined © / badge glyph | — | S04, S06 | skip (decoration only) |
| Tone-on-tone giant headline | — | S07 | **missing** — dark gold on gold, ink on ink |
| Numbered list with scroll-active row | — | S07 | have (Why partner) |
| Logo row | — | S04 | skip — no confirmed partner logos |
| Press cards | — | S08 | skip — no content |
| Full-width colour CTA bands, arrow swaps side on hover | 3 colours | S09 | **missing** — fits RSVP |
| Fixed left rail w/ vertical "scroll" label + progress fill | — | S12 | partial (thin HUD rail) |
| Vertical clock on right edge | — | S12 | have (horizontal, bottom) |
| Slide-out menu panel | open/closed | S11 | have (mobile full-screen menu) |
| Cookie banner | — | S13 | n/a — SUPER 27 sets no cookies/tracking |
| Footer: giant logo + lists + big email | — | S10 | partial |

## Inferred data model (CMS-driven marketing site — guesses)

```
TeamMember  order, name, role                       evidence: S07 list; confidence: high
PressItem   title, date (dd.mm.yyyy), image, url    evidence: S08 cards; confidence: high
Partner     name, logo                              evidence: S04 logo row; confidence: medium
Settings    address, email, socials, timezone label evidence: S10, S12; confidence: high
```
SUPER 27 needs none of these new entities.

## Cannot / will not take

| item | reason |
| --- | --- |
| Footage, photos, Utah imagery | theirs / licensed |
| Logo, wordmark, contour-line motif, red/orange/teal palette | their brand identity |
| Network logos row | third-party marks; SUPER 27 has no confirmed partners to show |
| Copy ("Ready for monumental TV?" etc.) | theirs |
| Press cards, team list content | theirs; SUPER 27 must not invent testimonials or people |
| Heavy loader blocking mobile | anti-pattern for WhatsApp traffic |

## Size

13 scenes on one page, 3 flows, 4 guessed entities. For SUPER 27 the pattern layer is **S**.
Hard parts: (1) diagonal panels with headline colour flipping exactly at panel edges at every width, (2) wedge clip transitions that stay smooth on iOS Safari without pinning jank, (3) all of it only pays off once real event photos exist.
