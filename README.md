# Flower of Life Research

This repository builds one website that holds two ebooks by Marko T. Manninen on the history of the Flower of Life symbol. The site runs as a single Cloudflare Worker project named `floweroflife`, and every chapter of both books is an ordinary HTML page.

| Book | Folder | Academia | ResearchGate |
| -- | -- | -- | -- |
| Artifacts of the Flower of Life (2015) | `books/artifacts` | [academia.edu](https://www.academia.edu/9644620/Artifacts_of_the_Flower_of_Life) | [researchgate.net](https://www.researchgate.net/publication/326589177_Artifacts_of_the_Flower_of_Life) |
| Creative Power of the Flower of Life (2016) | `books/creative` | [academia.edu](https://www.academia.edu/26319739/Creative_power_of_the_Flower_of_Life) | [researchgate.net](https://www.researchgate.net/publication/326589316_Creative_power_of_the_Flower_of_Life) |

## Where the text comes from

Both books were written in Markdown for GitBook 2 and published at `artifacts.flowerofliferesearch.com` and `creative.flowerofliferesearch.com`. The GitBook Legacy service still answers at those addresses with the front page of each book, and it returns an error for every chapter and picture. The folders under `books/` are copies of the two source repositories, [artifactsofthefloweroflife](https://github.com/markomanninen/artifactsofthefloweroflife) and [creativepowerofthefloweroflife](https://github.com/markomanninen/creativepowerofthefloweroflife), and the text in them is unchanged.

## How the build works

`build.mjs` reads `SUMMARY.md` of each book for the chapter order and reproduces what GitBook and the regexplace plugin did.

- A citation comment in the text becomes a numbered note, and each page lists its notes at the end.
- A picture marked with `{caption=1}` becomes a numbered figure such as Picture 6.1.3, with the same anchor the old site used.
- The references page collects every citation of the book, and the credits page collects every picture.
- Links to the two old addresses lead to the matching page of this site.
- Pictures are converted to WebP at a width of 1600 pixels at most, which brings the published site to about 10 MB.

`site.config.mjs` holds the settings of the site and of each book. It also lists a few anchors that were mistyped in the sources, so the build can link them to the right heading while the sources stay as written. `theme/` holds the page templates, the stylesheet and the script of the contents panel.

## Commands

```
npm install        install the build tools
npm run build      write the site to dist/
npm run check      build, then verify every internal link, anchor and picture
npm run dev        build and serve the site locally with Wrangler
npm run deploy     build, check and publish to Cloudflare
```

`scripts/test.sh` runs the same check for one commit inside a Docker container, from a clean export of that commit. The hook in `.githooks/pre-push` calls it for every push. A new clone turns the hook on with `git config core.hooksPath .githooks`.

## Research update

`reports/` holds the 2026 review of new literature and finds since the books were published, and `research_notes/` holds the notes behind it.
