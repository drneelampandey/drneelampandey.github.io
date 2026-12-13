# Site notes

React + Vite SPA deployed to GitHub Pages (`.github/workflows/deploy.yml`, base `/`).
Content lives in `src/config/doctorData.ts`. SEO basics (title, meta, JSON-LD) are static in `index.html`,
`public/robots.txt`, `public/sitemap.xml`. JSON-LD is generated at build time from `doctorData.ts` (`vite.config.ts` plugin replaces `<!--JSON_LD-->`), so hours/address/phone/postal code are edited only in `doctorData.ts`.
`public/google*.html` is the Search Console verification file: never delete it.
Hero photo has resized webp variants in `public/images/` (400w, 784w) generated with `cwebp`; regenerate if the photo changes.

## Future work
- **Pre-render to static HTML** (e.g. vite-react-ssg / vite-plugin-prerender) so the doctor's name, location,
  specialties and FAQs are in the first HTML response, not only after JS runs. Biggest remaining SEO win.
- Custom domain (e.g. drneelampandey.com) instead of github.io.
- Add `aggregateRating` JSON-LD only if it can be tied to reviews shown on the page (Google rejects self-serving ratings).
