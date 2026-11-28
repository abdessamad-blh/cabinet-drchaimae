# Dr Chaimae Al-Idrissi — Médecine Esthétique

Static website (Next.js 15 · TypeScript · Tailwind CSS v4) for an aesthetic medicine cabinet in Larache. French only, fully static, no backend.

## Commands
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serve ./out locally
npm run typecheck
```

## Where to edit
| What | File |
|---|---|
| Phones, WhatsApp, address, hours, map, Instagram, Google rating | `lib/site.ts` |
| Treatments (13 pages are generated from it), categories, "Vos besoins" | `lib/soins.ts` |
| Equipment (Duetto MT, SmartXide Punto, HIFU, Plexr) | `lib/technologies.ts` |
| Colours and fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |
| Logos (DR Chaimae, AC monogram) | `components/Logo.tsx` |
| Photos | `public/images/` |

To add a treatment, add an entry to `soins` in `lib/soins.ts` and an article in `articles`. Its page, the menu, the sitemap and the cards update automatically.

## Pages
`/` · `/soins/` · `/soins/[slug]/` (13) · `/technologies/` · `/le-cabinet/` · `/contact/` · `/mentions-legales/` · `sitemap.xml` · `robots.txt`

## Deploy (Netlify)
`netlify.toml` already sets the build command (`npm run build`), the publish folder (`out`) and Node 22. Connect the Git repo in Netlify and deploy.
Netlify's `URL` variable is picked up automatically for the sitemap, canonical URLs and structured data. Set `NEXT_PUBLIC_SITE_URL` only to override it, for example with a custom domain later.

Before launch, see `CONTENT_REVIEW.md`.

`mockup/` holds the approved standalone homepage mockup and is not part of the build.
