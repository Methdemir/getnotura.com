# Independent audit: MomentBack Web 2.0 (production build)

You are auditing an uncommitted change in this Astro 7 static site (branch feat/momentback-web2-20261202, base origin/studio-production).
Read-only. Do not edit files. Report findings only.

The change replaces sarperstudios.com/momentback/ (EN) and /momentback/tr/ with a new design and adds 9 more locales
(es, fr, pt-br, id, de, ja, ko, it, pl). Files: src/components/momentback/MomentBackWeb2.astro, src/content/momentback-web2.ts,
src/content/momentback-web2/*.json, src/styles/momentback-web2.css, public/momentback/replay.js, src/pages/momentback/**/index.astro,
src/pages/sitemap.xml.ts, scripts/validate-build.mjs, scripts/check-momentback-copy.mjs, docs/seo-domain-split/studio-baseline-hashes.json.
Use `git diff origin/studio-production` and `git status` to see everything. A built copy is in dist/ (run nothing that writes outside dist/ if you rebuild).

Check and report, most severe first, each with file:line, a concrete failure scenario and a suggested fix:

1. Correctness bugs in public/momentback/replay.js (the interactive demo): state machine hold -> rec -> play -> done, SAVE/STOP/Start over,
   early SAVE, automatic stop at the end, pausing while the scene or the controls are off screen (IntersectionObserver gating),
   prefers-reduced-motion, document.hidden, double clicks, focus handling, the no-JS fallback (html.js class), and the video play/pause button.
2. SEO: canonical, hreflang (reciprocal, x-default, pt-BR code vs /pt-br/ path), html lang, og:locale, sitemap.xml entries,
   JSON-LD validity (SoftwareApplication; offers; no claims the page cannot back), title/description lengths per locale, robots,
   duplicate content between locales, links to privacy/terms (they exist only in en and tr: /momentback/privacy/, /momentback/tr/privacy/ etc.).
3. Regression risk to the rest of the site: other pages, the old MomentBack privacy/terms pages, sitemap entries of other apps,
   validate-build.mjs rules that were loosened (replay.js allowance, removed baseline hashes) - is any protection weaker than necessary?
4. Accessibility: landmarks, heading order, button names, aria-live use, focus visibility, alt text, language switcher, contrast risks.
5. Performance: what loads before first paint, image sizes, font preloads, lazy loading, CLS risks.
6. Anything shown to users that does not work (dead links, controls that do nothing, placeholder text).

Keep it factual. Separate verified findings from guesses. End with a short verdict: blocking issues for release, if any.
