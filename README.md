# Ihor Prudkyi — Data Analyst Portfolio

Cinematic Coffee Hybrid V2 — content integration update. Original design and stylesheet unchanged.

## Run locally
This is the complete merged site. Extract the archive and open `index.html`. Preserve all directories and `.nojekyll`.

## Published project cards
- Apple Revenue Intelligence
- NYC Taxi Medallion Pipeline
- Beauty AI — Power BI Analytics
- A/B Testing — Statistical Analysis
- E-commerce Sales Analytics
- Beauty AI — Platform Development

Sales Performance and Restaurant Sales are hidden with `published: false` in `data/projects.js`. They are excluded from the gallery, counts, filters and case-study navigation. This is a display setting, not access control.

## Content and verification
- Apple: repository URL and updated real dashboard screenshot; PBIX is not included.
- Previous project URLs: extracted from the approved CV V5. Live destinations could not be checked from this environment.
- CV: original approved V5 PDF, unchanged, with its existing contact details and links. Apple is not yet listed in the CV itself.
- A/B Testing: use the CV-supported 800K+ user events figure instead of the previous draft's inconsistent conversion-rate/lift combination.
- A/B Testing and E-commerce now include real dashboard previews; E-commerce also includes Customer Engagement Analytics in its case study. Remaining three project screenshots are not available in this update. Cards use the existing neutral title treatment rather than claiming that a project is coming soon. Add actual screenshots in `assets/projects/` and set the corresponding `image` path in `data/projects.js`.
- The six-project selection follows the distinct linked projects in CV V5 plus Apple. Other project metrics inherited from the original configuration are not independently verified.

## Production QA
JavaScript syntax checked with Node. Isolated Chromium rendering (inlined local resources) passed at 1440, 820 and 390 px: six cards, search, filter, reset, manual carousel, CV path and all six case-study templates, including both E-commerce images. No JavaScript errors or horizontal overflow in these tests. Direct file and localhost navigation were blocked by the environment; cross-page navigation, actual download, automatic carousel timing and external links are not verified.

## Publish
Upload the contents of this archive to the root of the existing `prutkih86-oss/Ihor-Prudkyi-Portfolio` repository, retaining directory structure. Enable Settings → Pages → Deploy from a branch → main / root.
