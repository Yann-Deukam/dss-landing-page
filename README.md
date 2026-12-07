# DSS Deutsche SprachSchule — website redesign

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP 3 (ScrollTrigger).
Trilingual (DE / EN / FR), with a retrieval-based assistant that answers only from
this site's own content.

```bash
npm install
npm run dev        # http://127.0.0.1:5329
npm run typecheck
npm run build
npm start
```

---

## What is inside

| Route | Page |
| --- | --- |
| `/[locale]` | Home: hero carousel, stats, marquee, intro, programmes, four-step pathway, voices, DSS Car teaser, FAQ, closing CTA |
| `/[locale]/about` | Story, numbers, four principles, team structure |
| `/[locale]/courses` | Levels A1–C2, formats, fees, placement CTA |
| `/[locale]/ausbildung` | The dual system, sectors, route, requirements |
| `/[locale]/studium` | Admission, recognition, scholarships, one-year timeline |
| `/[locale]/health` | Nursing, elderly care, dental and PTA routes, Anerkennung |
| `/[locale]/visa` | Four visa types, preparation, arrival checklist |
| `/[locale]/stories` | Six participant testimonials, one editorial lead |
| `/[locale]/blog`, `/blog/[slug]` | Journal index and three full articles |
| `/[locale]/contact` | Validated enquiry form, contact details, location card |
| `/[locale]/cars` | **DSS Car** — coming-soon premium rental venture, interest capture |
| `/[locale]/imprint`, `/privacy`, `/terms` | Legal pages |
| `not-found`, `error`, `global-error`, `loading` | Designed, trilingual where it matters |

API routes: `POST /api/chat` (assistant), `POST /api/contact` (enquiry validation),
`POST /api/interest` (DSS Car waiting list). All three are local and dependency-free.

---

## Language switching

- `src/middleware.ts` resolves `/` to `/de`, `/en` or `/fr` using the `dss_locale`
  cookie, then the browser's `Accept-Language`, then German.
- Every internal link is locale-prefixed, so each language has its own indexable URL.
- The switcher keeps you on the same page and remembers the choice for a year.
- `generateMetadata` emits canonical URLs plus `hreflang` for all three languages and
  `x-default`.
- The `<html lang>` attribute follows the active language (`de-DE`, `en`, `fr-FR`).

## Content and copy

Everything a visitor reads lives in three typed dictionaries:

```
src/i18n/en.ts   ← the shape (Dictionary type lives here)
src/i18n/de.ts   ← typed against it
src/i18n/fr.ts   ← typed against it
```

A missing or misspelled key in German or French is a TypeScript error, so the three
languages can never drift apart. To change a sentence, edit it in all three files.

## The assistant

`src/lib/chat/knowledge.ts` flattens the active language's dictionary into ~120 short
passages, each carrying the page it belongs to. `src/lib/chat/retrieve.ts` scores them
by term overlap, title weight and phrase match. The API returns the best passage plus
one or two source links.

- No API key, no per-message cost, no third-party service.
- It cannot invent an answer: below the score threshold it returns an escalation
  message with the real email address.
- Editing the site automatically updates what the assistant knows.
- A small in-memory limiter caps each IP at 24 questions per minute.

To move to an LLM later, keep the retrieval step and pass the top three passages as
context — the seam is the single `search()` call in `src/app/api/chat/route.ts`.

## Motion

- `Reveal` — once-only, softly weighted entrance on scroll.
- `Parallax` — scrubbed layer movement inside fixed-ratio frames.
- `HeroCarousel` — GSAP text entrance per slide, 8.2s autoplay, hover pause,
  swipe, dots and counter.
- `PageLoader` — one short entry transition per browser session, never on navigation.
- `prefers-reduced-motion` disables all of it, and `ScrollTrigger` is registered once.

## Design tokens

`src/app/globals.css` holds the palette used with restraint: `ink #0b0b0c`,
`paper #f7f4ee`, `red #c1121f`, `gold #e3b04b`. The German tricolour appears only as a
2px rule (`.tricolor`) and as small accents — never as a flat flag stripe across a
section. Satoshi Variable and Satoshi Variable Italic are self-hosted from
`public/fonts/` and preloaded.

## Fonts

```
public/fonts/Satoshi-Variable.woff2
public/fonts/Satoshi-VariableItalic.woff2
```

Both are the Fontshare (Indian Type Foundry) releases, free for personal and
commercial use. Replace the files with your licensed copies under the same names —
nothing else needs to change.

## Images

Current files in `public/images/` are placeholders with the final aspect ratios:

| File | Used by |
| --- | --- |
| `hero-classroom.jpg` | Hero slide 1, about page, social cards |
| `hero-learning.jpg` | Hero slide 2, home intro, about story |
| `hero-arrival.jpg` | Hero slide 3, Ausbildung, Studium |
| `car-hero.jpg` | DSS Car hero and manifesto |

Drop your HQ photography in under the same names (1600×900 or larger for the hero
frames) and every page picks it up. Next/Image handles sizing and AVIF/WebP.

## SEO and AEO

- `generateMetadata` per page: title, description, canonical, hreflang, Open Graph,
  Twitter cards.
- JSON-LD: `EducationalOrganization` + `LanguageSchool`, `WebSite`, `Course`,
  `FAQPage`, `BreadcrumbList`, `BlogPosting`, `Service`.
- `app/sitemap.ts` lists every page in every language with alternates.
- `app/robots.ts` allows AI crawlers explicitly; `public/llms.txt` summarises the
  organisation for answer engines.
- Semantic headings, descriptive alt text, skip link, visible focus states.

## Deployment notes

The app runs on Node (or any Next.js host). The contact and interest routes validate
input but do not persist it yet — wire `deliver()` in `src/app/api/contact/route.ts`
to an email provider or database before going live. Legal texts in `src/i18n/*` are
placeholders and must be reviewed by DSS.

---

## How we build this together

1. **This zip** — the complete site, running end to end.
2. **Your assets** — drop the HQ images and the licensed Satoshi files in, we check
   the hero crop and font weights on real content.
3. **Copy review** — you correct company facts, addresses, names, prices and legal
   wording in the three dictionaries.
4. **Content depth** — real team portraits, more stories, current course dates.
5. **Integrations** — enquiry email delivery, then DSS Car's waiting list, then a
   booking or payment flow if you want one.
6. **Publish** — domain, analytics of your choice, and a final Lighthouse pass.
