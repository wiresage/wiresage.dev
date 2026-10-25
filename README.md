# wiresage.dev

Source for the [WireSage](https://github.com/wiresage) website: one static page in plain HTML, CSS and JavaScript. No build step, no dependencies.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The page. The head carries the SEO markup and the JSON-LD; the logo and diagrams are inline SVG. |
| `site/site.css` | The styles. |
| `site/data.js` | The project list: descriptions, features and quick starts. |
| `site/site.js` | Renders the project browser and the live GitHub data. |
| `wiresage-brand/` | Favicons and the 1200×630 social image, from the brand kit. |
| `robots.txt`, `sitemap.xml` | For crawlers. |
| `CNAME` | Custom domain (`wiresage.dev`) for GitHub Pages. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, without Jekyll. |
| `Dockerfile`, `nginx.conf` | nginx image that serves the site: non-root, port 8080, gzip and cache/security headers. |
| `docker-compose.yml` | Runs that image. |
| `.dockerignore` | Keeps `design/` and `.git` out of the Docker build. |
| `design/` | Local design hand-off files. Git-ignored: not source, not deployed. |

`site/` and `wiresage-brand/` are copied from the design export unchanged, so a new export drops in. The implementation's own changes are in `index.html` (head, a hidden heading, no design-tool annotations).

Fonts (Outfit, Source Serif 4, JetBrains Mono) load from Google Fonts. Stars and "Updated" come from the GitHub API when the page opens, and stay hidden if that fails.

## Preview

```sh
python -m http.server 8000
```

## Docker

```sh
docker compose up -d --build   # http://localhost:8089
docker compose down
```

Another host port: `PORT=9000 docker compose up -d`. Without Compose:

```sh
docker build -t wiresage-dev .
docker run --rm -p 8089:8080 wiresage-dev
```

## SEO

What is in place, and what to keep current:

- **Head:** a keyword-led `<title>` (60 characters) and description (under 160), canonical URL, robots directives, Open Graph and Twitter cards with the social image and its alt text.
- **Structured data:** one JSON-LD graph in `index.html`: `Organization`, `WebSite`, `WebPage` and an `ItemList` of the projects as `SoftwareSourceCode` with their GitHub repositories.
- **Content:** one `h1`, a proper `h2`/`h3` outline, and a `<noscript>` project list so the projects are in the HTML even before JavaScript runs.
- **Crawlers:** `robots.txt` points to `sitemap.xml`. Update the sitemap's `lastmod` when the content changes.

When a project is added or removed, update all of these together: `site/data.js`, the `<noscript>` list, the JSON-LD `ItemList` (including `numberOfItems`) and the topology SVG in `index.html`.

Outside this repository: serve one host only (redirect `www.wiresage.dev` to `wiresage.dev`), and keep the GitHub organization's website field and each repository's topics up to date.

## Deploy

GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**. The `CNAME` file sets the custom domain; point the domain's DNS at GitHub Pages. Any static host works the same way.
