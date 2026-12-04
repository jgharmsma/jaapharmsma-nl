# jaapharmsma.nl

The source of [jaapharmsma.nl](https://jaapharmsma.nl), the personal site of Jaap Harmsma: notes on building and running teams of AI agents.

Plain static HTML and one stylesheet. No build step and no framework. The only script besides the theme toggle is a cookieless, self-hosted Umami tracker for anonymous statistics.

## Structure

| Path | What |
|---|---|
| `index.html` | Home page with `Person` structured data (JSON-LD) |
| `about/`, `projects/`, `writing/` | Pages, one folder each for clean URLs |
| `cv/index.html` | CV on one page (Dutch) |
| `cv/jaap-harmsma-cv.pdf` | Downloadable A4 version of the CV, printed from `/cv/` (one page) |
| `writing/<slug>/index.html` | English article (canonical URL), with `Article` structured data |
| `writing/<slug>/nl/index.html` | Dutch translation of the same article (`hreflang` linked) |
| `style.css` | Single stylesheet in the style of politiekcorrect.com, light and dark via `prefers-color-scheme` |
| `theme.js` | Small theme toggle (light/dark), remembers the choice in `localStorage` |
| `images/` | Images, as WebP |
| `sitemap.xml`, `robots.txt`, `404.html` | Search and error handling |

## Writing

- [Why I stopped letting checks fail my AI agents' work](writing/checks-as-tools-not-gates/index.html)

## Preview locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## License

Code (HTML structure and CSS) is under the MIT license. The text, images and the dashboard screenshot are copyright Jaap Harmsma, all rights reserved. See [LICENSE](LICENSE).

## Contact

[GitHub](https://github.com/jgharmsma) · [LinkedIn](https://www.linkedin.com/in/jaapharmsma/) · [X](https://x.com/Jaap_NL_)
