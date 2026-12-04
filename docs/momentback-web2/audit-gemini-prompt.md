# Multilingual content and visual consistency review: MomentBack Web 2.0

Read-only review. Do not edit any file. Answer in Turkish, as a numbered list, most important first.

Context: sarperstudios.com/momentback/ is the marketing home of MomentBack, an Android instant replay camera:
while the camera is open the phone holds the last 15/30 seconds (60/120 with Pro); pressing SAVE keeps those
seconds and recording continues until STOP; one MP4 lands in Movies/MomentBack. Free; Pro is a one-time purchase.
No account, no ads, no analytics, no uploads. The page has an illustrated kingfisher demo (5× speed) and real app screens.

Files (in this workspace):
- Source copy: src/content/momentback-web2/en.json
- Translations: src/content/momentback-web2/{tr,es,fr,pt-BR,id,de,ja,ko,it,pl}.json
- The app's own UI words per language (must match exactly where the page names a button/state): docs/momentback-web2/app-glossary.json
- Screenshots of the built pages: docs/momentback-web2/qa/locales/<locale>-<width>-fold.png for widths 320, 360, 390, 768, 1280, 1920,
  and full pages docs/momentback-web2/qa/locales/{en,ja,ko,de,tr}-390-full.jpg and -1920-full.jpg

Check each translation against en.json:
1. Meaning errors, mistranslations, claims that differ from English (numbers, Free/Pro split, 15/30/60/120 s, Android 10+, privacy claims).
2. Button/state words that differ from the app glossary (SAVE, STOP, READY, CLIP, Clips, etc.).
3. Unnatural or machine-sounding phrasing a native speaker would notice; wrong register (formal/informal mixed within a page).
4. Typos, wrong diacritics, wrong quotation marks or punctuation for that language, untranslated English left in by mistake
   (brand names MomentBack, The Miller Moments, Google Play, Pro and Movies/MomentBack stay in English on purpose).
5. SEO: are meta.title and meta.description natural and keyword-relevant in that language (what would people search for)?
6. Visual (from the screenshots): text overflow, clipped text, awkward line breaks, wrong font fallback for Japanese/Korean,
   inconsistent spacing between languages, anything that looks broken in one language but fine in English.
   Also check the MomentBack logo is the same everywhere (header, footer, share image public/momentback/web2/og-image.jpg).

For every finding give: locale, JSON key path (e.g. hero.lede), current text, suggested text, and why.
Do not suggest design changes; only language and rendering defects. End with a one-line verdict per locale (ready / needs fixes).
