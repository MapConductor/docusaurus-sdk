# MapConductor for Docusaurus — samples

The samples of `@mapconductor/docusaurus-sdk`, in six languages: Japanese (`docs/`, at `/`) and English, German, Latin American Spanish, Thai and Hindi (`i18n/<locale>/docusaurus-plugin-content-docs/current/`, at `/en/`, `/de/`, `/es-419/`, `/th/`, `/hi/`). Every translation has the same pages and the same blocks as `docs/`. They are the pages of astro-sdk's sample site that use the core elements, with the same ```` ```mapconductor ```` blocks; files the blocks use are in `static/img/`.

```sh
npm run start      # dev server (Japanese; `npm run start -- --locale en` for another language)
npm run build && npx docusaurus serve --port 3210
BASE=http://localhost:3210 node scripts/smoke-samples.mjs <screenshot dir>
LOCALE=en BASE=http://localhost:3210 node scripts/smoke-samples.mjs <screenshot dir>   # one translation
```
