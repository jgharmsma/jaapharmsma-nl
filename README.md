# jaapharmsma.nl

The source of [jaapharmsma.nl](https://jaapharmsma.nl), the personal site of Jaap Harmsma: notes on building and running teams of AI agents.

Plain static HTML and one stylesheet. No build step, no framework, no tracking scripts.

## Structure

| Path | What |
|---|---|
| `index.html` | Home page with `Person` structured data (JSON-LD) |
| `about/`, `projects/`, `writing/` | Pages, one folder each for clean URLs |
| `writing/<slug>/index.html` | Articles, with `Article` structured data |
| `style.css` | Single stylesheet in the style of politiekcorrect.com, light and dark via `prefers-color-scheme` |
| `theme.js` | Small theme toggle (light/dark), remembers the choice in `localStorage` |
| `lang.js` | English/Dutch toggle on article pages (English default; `?lang=nl`) |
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
