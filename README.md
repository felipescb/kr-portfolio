# Kleber Rodrigues

Static editorial site for Kleber Rodrigues and Alkimista Beauté. Black field, white type, large photographs, and very little copy — an artist portfolio, not a salon page.

The site is in English and Brazilian Portuguese. **EN / PT** in the header switches the copy and keeps the choice for the next visit. A shared link can force a language with `?lang=en` or `?lang=pt`. On a first visit, with nothing saved, the page follows the browser language.

## Sections

1. Opening — full-viewport portrait, name, “Beauty Artist”, the line *Beauty. Identity. Art.*, and Alkimista Beauté kept quiet
2. The Work — selected plates
3. Kleber Rodrigues — a short text, not a résumé
4. Alkimista Beauté — the house in Barra da Tijuca
5. Press / Editorial
6. Contact

## Photographs

Selected work stays in color. The opening, the portrait of Kleber, and the house stay black and white.

Some plates are a slow crossfade of one photoshoot, not a GIF. Numbered marks step through those frames. Hover pauses the cycle. With reduced motion, only the first frame shows until a mark is chosen.

| Plate | Files | Picture |
| --- | --- | --- |
| Opening | `images/hero.jpg` | Portrait, nearly full frame |
| 01 Visage | `images/gloss-1.jpg` … `gloss-4.jpg` | Copper beauty series, one shoot |
| 02 Editorial | `images/work-01.jpg`, `work-02.jpg` | Blazer editorial, close then full length |
| 03 Portrait | `images/platinum.jpg` | Platinum portrait |
| 04 Backstage | `images/work-04.jpg` | Kleber at work |
| 05 Process | `images/process.jpg` | Hair being finished |
| 06 Wave | `images/wave.jpg` | Long waves |
| 07 Identity | `images/identity-tight.jpg`, `work-06.jpg`, `identity-full.jpg` | Short curls, one shoot |
| 08 Color | `images/work-05.jpg` | Daylight portrait |
| Kleber | `images/kleber.jpg` | Portrait beside the text |
| The house | `images/house.jpg` | The house and pool, wide frame |
| Atelier | `images/atelier.jpg` | The room |

Use `.jpg` or `.webp`, and write a real `alt` when the image carries meaning the caption does not. Paths are relative, so the site works locally and on GitHub project pages.

## Preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173`.

## GitHub Pages

The site is plain HTML, CSS, and JavaScript. No build step.

1. Push `main`.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Branch `main`, folder `/ (root)`, then save.

The project URL will be `https://felipescb.github.io/kr-portfolio/`. `.nojekyll` is included so Pages serves the files as they are.
