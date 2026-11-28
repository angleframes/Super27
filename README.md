# SUPER 27 — Partner Invitation

A single-page, cinematic invitation website for Sterling Study Abroad's
**Million Dollar Deal — SUPER 27**, written for university and institutional partners.

Five sections on one scrolling page:

| # | Section | File |
|---|---|---|
| 01 | Cinematic introduction | `src/sections/Hero.tsx` |
| 02 | The experience (previous event photos and film) | `src/sections/Experience.tsx` |
| 03 | The official invitation | `src/sections/Invitation.tsx` |
| 04 | Why partner with SUPER 27 | `src/sections/WhyPartner.tsx` |
| 05 | Partner RSVP, closing and footer | `src/sections/Rsvp.tsx` |

Stack: React, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, Lenis (smooth scroll
on desktop only). No backend, no database: it builds to static files.

---

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The finished site is in `dist/`. Upload that folder anywhere.

---

## Edit the event details

All facts live in **`src/content/event.ts`**.

- `date`, `time`, `venue` — leave as `null` until confirmed; the page shows "To be confirmed".
  When confirmed, write them as text, e.g. `date: 'Saturday, 14 February 2027'`.
- `expectedAudience` — the 1,600+ figure and its disclaimer.
- `rsvpEmail` — where RSVP emails are addressed (currently `irm@sterlingabroad.co.uk`).
- `benefits` — the seven "Why partner" points, in order.

## Add or replace photos and video

Everything is listed in **`src/content/media.ts`**. Files go in `public/assets/super27/`:

```
public/assets/
  sterling-logo.svg            ← official logo (see "Logo" below)
  super27/
    hero/                      ← hero background image / muted loop
    previous-event/
      photos/                  ← previous event photographs
      videos/                  ← highlight film + poster
    invitation/                ← spare
    gallery/                   ← spare
```

**To add a photo**

1. Copy it into `public/assets/super27/previous-event/photos/`, e.g. `counselling-01.jpg`.
2. In `media.ts`, set an entry's `src` to `'previous-event/photos/counselling-01.jpg'`.
3. Write a real `alt` description and, if you like, a `caption`.
4. Set `shape` to `'landscape'`, `'portrait'` or `'square'` to choose the frame.
5. If the crop cuts off faces, set `focus`, e.g. `'50% 25%'` keeps the upper part.

Reorder the `photos` list to reorder the gallery. Delete an entry to remove a photo.
Any entry with `src: null` shows a clearly labelled **"Pending asset"** placeholder, and a
file that fails to load falls back to the same placeholder, so nothing ever breaks.

Other slots in the same file: `previousEvent.feature` (the big full-width reveal),
`benefitPhotos` (one per benefit), `hero.image` / `hero.video` (hero background),
`previousEvent.title` and `year` (shown as a label, hidden when `null`).

Please only use genuine photographs from Sterling events in these slots.

**Highlight film**

```ts
highlightVideo: {
  src: 'previous-event/videos/highlights.mp4',   // or a full https:// URL to an MP4
  poster: 'previous-event/videos/highlights-poster.jpg',
  title: 'Million Dollar Deal 2026 — highlights',
},
```

The play button opens a full-screen player with standard controls. With no `src`, the card
shows "Pending asset" and does nothing. With no poster, the film's own first frame is used.

### Keep media light (phones on mobile data)

- Photos: about 2400px on the long side, JPG quality ~80, under ~600 KB each.
  `npm run optimize` does this for everything in `public/assets/super27/`
  (originals are backed up to `media-originals/`). `npm run optimize -- --dry` previews.
- Highlight film: H.264 MP4, 1080p or 720p, ideally under 40 MB:
  ```bash
  ffmpeg -i input.mov -c:v libx264 -crf 24 -preset slow -vf "scale=-2:1080" -c:a aac -b:a 128k -movflags +faststart highlights.mp4
  ```
- Hero loop (muted, autoplay): 8–15 seconds, no audio, under 6 MB:
  ```bash
  ffmpeg -i input.mov -an -c:v libx264 -crf 28 -vf "scale=-2:1080" -movflags +faststart hero-loop.mp4
  ```
- All images except the hero load lazily.

## Logo

The header and invitation use a text wordmark until the official file is supplied.
Put the official logo at `public/assets/sterling-logo.svg` (or `.png`) and set
`LOGO_FILE` in `src/components/ui.tsx`, e.g. `const LOGO_FILE = 'sterling-logo.svg'`.
A dark logo is inverted automatically on dark backgrounds.

## RSVP: how it works

The form validates the three required fields (email is optional but checked if given),
then opens the visitor's email app with a pre-written message to `rsvpEmail`.
The site never claims a response was received: it says plainly that the email must be
sent, and offers **Open email again**, **Copy email details** and **Copy address** for
devices with no email app.

To use a real form service or API later, open `src/lib/rsvp.ts`, set `RSVP_ENDPOINT` to
the URL (it receives a JSON POST) and adjust `submitToEndpoint` if needed. The form then
posts there first, shows "Received" only when the server returns success, and falls
back to email otherwise.

## Motion and accessibility

- Landing page (`src/components/Welcome.tsx`): gold line → giant "27" → waits. Visitors enter with "Open the invitation", a scroll/swipe, a click, or Enter / Space / ↓; the camera then dives into the hero. Shown on every visit. Links to a section (e.g. `…/#rsvp`) skip it. Reduced motion: same page, no movement.
- Desktop HUD (`src/components/Hud.tsx`): section index, scroll rail, pointer readout, live India clock. Decorative, hidden on phones.
- Hero globe (`src/components/Globe.tsx`) is a 2D canvas, paused when off-screen; shown only when no hero image/video is set.

- Smooth scrolling is on for mouse and trackpad only; phones keep native scrolling.
- The horizontal gallery is pinned only on screens ≥1024px; phones get a stacked collage.
- With the system "Reduce motion" setting on, all scroll animations, the intro sequence and
  smooth scrolling are switched off, and the gallery becomes a normal horizontal scroller.
- Skip link, keyboard-reachable controls, visible focus rings, labelled form fields with
  announced errors, an accessible video dialog (Esc closes, focus returns).

---

## Deploy (static hosting)

The build uses relative paths, so `dist/` works from a domain root or a sub-folder.

- **GitHub Pages:** push to GitHub, then in the repo go to Settings → Pages → Source:
  *GitHub Actions*. The included workflow `.github/workflows/deploy-pages.yml` builds and
  publishes on every push to `main`.
- **Netlify / Cloudflare Pages:** build command `npm run build`, output folder `dist`.
- **Any web host / cPanel / S3:** run `npm run build` and upload the contents of `dist/`.

**WhatsApp and email link previews** need an absolute image URL. After deploying, edit
`index.html` and change `content="./og-image.jpg"` to the full address, e.g.
`content="https://your-domain.com/og-image.jpg"`, and add
`<meta property="og:url" content="https://your-domain.com/" />`.

## Project notes

- `replica/recon.md` and `replica/features.csv` — design research notes (reference site
  patterns and Sterling brand colours). The reference site was studied for pacing and
  motion only; no content, imagery or code was taken from it.
- Brand tokens (colours, fonts) are at the top of `src/index.css`.
