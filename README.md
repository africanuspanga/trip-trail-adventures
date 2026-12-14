# Trip Trail Adventures

Marketing site for Trip Trail Adventures, an Arusha-based tour operator running
Northern and Southern Circuit safaris, Kilimanjaro treks and Zanzibar extensions.

Production: https://www.triptrailadventure.com

Built with **Next.js 16.5** (App Router), TypeScript, Tailwind CSS v4 and Motion.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Structure

```
app/
  page.tsx                    Home: hero, about, packages, destinations, partners, CTA
  about/                      About the company
  destinations/               Grid of 13 destinations
  destinations/[slug]/        Full write-up per destination (~600 words each)
  packages/                   20 itineraries, tabbed by circuit
  packages/[slug]/            Day-by-day itinerary, inclusions and exclusions
  kilimanjaro/                The six routes, climatic zones, what's included
  kilimanjaro/[slug]/         Stage-by-stage route detail
  contact/                    Contact channels plus the enquiry form
  book/                       The booking form
  privacy/                    Privacy policy (linked from the footer and the booking form)
  actions.ts                  submitBooking server action
components/                   Header, footer, hero, cards, forms, shared UI
lib/
  site.ts                     Contact details, social profiles, nav, partner and payment logos
  destinations.ts             Destination content
  packages.ts                 Safari itineraries
  kilimanjaro.ts              Kilimanjaro routes
public/
  brand/                      Logo (beige and green) and WhatsApp icon
  images/                     Photography
  logos/partners|payments/    Recommended-by and payment logos
  video/                      hero.mp4, hero-mobile.mp4, hero-poster.jpg
```

## Content rules

- **No pricing anywhere.** Itineraries list inclusions and exclusions only.
  Park fee, tipping and equipment charges have been reworded to "on request".
- Every package, route and destination page carries a Book Now CTA that
  deep-links into `/book` with the tour pre-selected, e.g.
  `/book?tour=Machame%20Route&type=Kilimanjaro%20Trek`.

## Booking enquiries

`submitBooking` in `app/actions.ts` validates the form, then:

1. If `RESEND_API_KEY` is set, emails the enquiry to `BOOKING_TO_EMAIL`
   (defaults to `info@triptrailadventure.com`) with the sender's address as reply-to.
2. Otherwise it logs the enquiry server-side.

Either way the visitor gets a reference number and WhatsApp / email fallbacks,
so nothing is lost if email delivery is not configured yet. Copy `.env.example`
to `.env.local` and fill in the key to turn email on.

## Hero video

The source clip is re-encoded into `public/video/`:

| File               | Size    | Notes                                  |
| ------------------ | ------- | -------------------------------------- |
| `hero.mp4`         | ~3.8 MB | 1600px wide, desktop                   |
| `hero-mobile.mp4`  | ~1.3 MB | 960px wide, served under 640px         |
| `hero-poster.jpg`  | ~128 KB | Poster frame shown while buffering     |

The original 26 MB master is kept at the repo root as
`hero-video-original.mp4`. To regenerate after replacing it:

```bash
ffmpeg -i hero-video-original.mp4 -vf "crop=1920:968:0:56,scale=1600:-2" \
  -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -an -movflags +faststart \
  public/video/hero.mp4
```

## Brand

| Token          | Value     | Use                                         |
| -------------- | --------- | ------------------------------------------- |
| `olive-700`    | `#4b5320` | Brand military green; buttons on light bg   |
| `olive-950`    | `#2a3017` | Dark sections, header, footer               |
| `beige-brand`  | `#d8c7a3` | Brand beige; accents and buttons on dark bg |
| `bark-700`     | `#474532` | Body copy on light backgrounds              |
| `sand-50`      | `#fdfbf7` | Page background                             |

Display type is Fraunces, UI type is Manrope, both via `next/font`.

The logo is `public/brand/logo-primary.png` (green mark, dark wordmark) with a beige
twin, `logo-beige.png`, for the dark footer and mobile menu; both render through
`components/logo.tsx`. Over the home hero the header logo hangs on a cream tab that
blends into the cream header bar once it turns solid. The favicon (the Africa/giraffe mark) is `app/icon.png` and `app/apple-icon.png`;
the default share image (`app/opengraph-image.tsx`) shows the logo on cream.

Social icons render unlinked until a profile URL is added to `socials` in
`lib/site.ts`; adding one also lists it in the organisation JSON-LD.

## Contact

Phone / WhatsApp **+255 765 603 466** · **info@triptrailadventure.com** · Arusha, Tanzania
