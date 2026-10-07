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

## Replace the photographs

Files in `images/` are monochrome light studies, stand-ins until Kleber’s pictures are in place. Swap a file and keep the same name, or change the `src` in `index.html`.

| Plate | File | Suggested picture |
| --- | --- | --- |
| Opening | `images/hero.jpg` | Portrait, nearly full frame |
| 01 Visage | `images/work-01.jpg` | Close portrait |
| 02 Editorial | `images/work-02.jpg` | Full-length look |
| 03 Cut | `images/work-03.jpg` | Cut with bangs |
| 04 Backstage | `images/work-04.jpg` | Kleber at work |
| 05 Color | `images/work-05.jpg` | Daylight portrait |
| 06 Identity | `images/work-06.jpg` | Short curls |
| Kleber | `images/kleber.jpg` | Portrait beside the text |
| The house | `images/house.jpg` | Alkimista Beauté, by the pool |
| Atelier | `images/atelier.jpg` | The room |

Photographs are shown in black and white by the stylesheet (`filter: grayscale(1)` in `css/styles.css`).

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
