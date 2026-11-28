# Recon notes — emblematica.agency (design reference for SUPER 27)

Source: https://emblematica.agency/ (home, desktop, read at human speed). Patterns only — no 3D characters, photos, copy, colours or code taken.

## Scenes seen

| ID | scene | pattern |
| --- | --- | --- |
| S01 | Hero | cluster of floating 3D objects on light grey; three small caps captions along bottom (left / centre / right); pill MENU button with dot icon centred; lime pill CTA "Share a brief" top-right, always visible |
| S02 | Manifesto | dark panel rises over hero, objects scatter upward with parallax; large paragraph whose words light up grey → white as you scroll |
| S03 | Services | pinned stack of colourful rounded cards; each new card flies in tilted from the side and lands on the stack |
| S04 | Process manifesto | same word-fill paragraph, key phrases get a hand-drawn pink underline as reading reaches them |
| S05 | About | light section, centred headline, portrait photo, small caps side notes |
| S06 | Awards / objects | more floating 3D objects |
| S07 | Loop | page wraps back to the hero (infinite scroll) |

## Taken into SUPER 27 (own code)

| pattern | where | file |
| --- | --- | --- |
| Scroll word-fill statement | Invitation intro (section 03) | `src/components/ScrollFill.tsx` |
| Hand-drawn underline drawn on reach | "international universities", "1,600 eligible students" | same |
| Persistent CTA pill | bottom-right after hero, hidden over RSVP | `src/components/FloatingCta.tsx` |

## Skipped

| pattern | reason |
| --- | --- |
| Pinned flying card stack | brief asks for editorial layout, not cards, for the 7 benefits |
| Floating 3D object cluster | no such assets; their characters are their work |
| Infinite loop page | scroll hijack, disorienting for partners |
| Lime / pink palette, their copy | their brand |
