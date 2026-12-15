# KIOKU V6

KIOKU is an independent English-language reference catalogue for Japanese anime figure lines, with collector discovery and condition-note tools. Catalogue references do not imply physical stock, pricing, maker authorization, or checkout.

## Pages and features

- Home, Collection, Figure Finder, line reference detail, Condition Guide, Journal, and About.
- Search, maker and line filters, sorting, saved references, shareable filters, and comparison of up to three references.
- Three-question Finder, reference diagram zoom, and a private local condition-note tool with copy and text export.

## Source layout

The deployed Guardian + Spotlight build starts with the seven HTML files at the root of kioku-v4. The old flat pages/*.html templates are retained for reference only. Edit the shared shell in components/v2i-shell and the generated routes in pages/v2i-catalogue and pages/v2i-utilities.

Run npm run build and node scripts/verify-v2i-output.mjs to check all 95 routes. The active build uses scripts/build.mjs and scripts/v2i-build.mjs. The older standalone preview does not represent the deployed catalogue.

The collector interactions remain in `features/`.

## Build

```sh
npm test
npm run build
npm run preview
```

The static build writes `dist/`. For a local HTTP preview, run `python3 -m http.server 8000 -d dist` and open `http://localhost:8000`. The standalone preview is written to `KIOKU-V6-Interactive-Website-Preview.html`.

The browser QA uses Playwright with Chromium and tests five viewport widths; it can also run against WebKit with `KIOKU_BROWSER=webkit npm run qa:browser`. It creates no screenshots.
