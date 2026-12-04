# Task: localize the MomentBack website copy into 10 languages

Source: `src/content/momentback-web2/en.json` (English, approved, final).
Write these files (do NOT write tr.json, it is done separately), each a complete translation with the IDENTICAL JSON structure (same keys, same array lengths, same order):
`es.json`, `fr.json`, `pt-BR.json`, `id.json`, `de.json`, `ja.json`, `ko.json`, `it.json`, `pl.json` in `src/content/momentback-web2/`.

Rules:
1. The app's own UI words must match the app exactly in each language. Use `docs/momentback-web2/app-glossary.json`: `actionSave` for SAVE, `actionStop` for STOP, `stateReady` for READY, `stateClip` for CLIP, `navClips` for Clips. Example: in Turkish "Press SAVE" becomes "KAYDET'e bas…", the HUD "READY · 30s" becomes "HAZIR · 30 sn" (use the same unit style the app uses in that language, see `toastSavedWindow`/`settingsReplayLength`). In `demo.holding`, `demo.ready`, `demo.clip`, `demo.saved`, `demo.playback` keep it short and uppercase like a camera HUD (CJK: no uppercase).
2. Keep every placeholder exactly: `{t}`, `{a}`, `{b}`, `{n}`, `{len}`, `{from}`, `{to}`.
3. Do not translate: MomentBack, Google Play, Movies/MomentBack, MP4, 720p30, 1080p30, 1080p60, 4K30, Galaxy M21, Pro, Daniel, Ben, "The Miller Moments" (series title may stay in English), "The Fish Story" may be translated naturally. In `spec` the Languages value stays exactly as in English (native names).
4. Write like a skilled native copywriter for a premium, calm product site: natural, concise, not literal, no exclamation marks, no hype. Match the tone and terminology of the store listing in `docs/momentback-web2/store-listings/<lang>.md` (use pt-BR.md for pt-BR).
5. Keep facts exactly: 15/30 s free, 60/120 s Pro, one-time purchase, no subscription, no account, no ads, no analytics, works offline, Android 10+, nothing saved until SAVE, recording continues until STOP, the camera must already be open, the website demo runs at 5× real time, the screen recording was made on 17 November 2026 on an earlier build.
6. `meta.title` max ~65 characters, `meta.description` max ~160 characters, include the natural local search phrase for "instant replay camera" / "save the last 30 seconds" in that language.
7. Typographic quotes appropriate to each language (e.g. „…“ in German and Polish, « … » in French, 「…」 in Japanese).
8. Output valid UTF-8 JSON only. Do not modify any other file.
At the end print one line per file: OK or the problem.
