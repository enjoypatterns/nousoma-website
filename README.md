# Nousoma website

Promotional site and blog for **Nousoma**, the app blocker and routine builder for body and mind on iPhone
(the app's code still calls it Gymnie). Built with Jekyll for GitHub Pages, modelled on the
Hedgehog Bits site. No cookies. JavaScript: Umami's cookieless page-view counter (`umami_website_id` in `_config.yml`, production builds only), and the breathing guide on `/breathing-exercises/` (`assets/js/breathing.js`, no storage).

## Design

Colours, type and shapes follow the app's design tokens (`GymnieDesign/Sources/Tokens.swift`):

| Token | Light | Dark | Use |
|---|---|---|---|
| Cascading White / Lead | `#F6F6F6` | `#161618` | Page |
| Lead / Cascading White | `#202022` | `#F6F6F6` | Text, primary buttons |
| Warm Haze (deepened) | `#5F5858` | `#B6B1C0` | Secondary text |
| Crunch gold (Soma, body) | `#F3BA60`, text `#7A5310` | `#F3BA60` | Body cards, rings |
| Lavender (Nous, mind) | `#9C93D3`, text `#4F4596` | `#CFC8F0` | Mind cards, links, overlines |
| Pastel tints | peach `#F8D9A0`, lavender `#E0DBF3`, mist `#ECEAF0`, butter `#FBEBCB` | darker tints | Cards by meaning: body = peach, mind = lavender, calm = mist |

- **Font:** Figtree (SIL OFL 1.1, licence in `assets/fonts/`), the app's typeface, served from this site as
  a 27 KB variable WOFF2 (weights 300–900). Converted from the app's `Figtree.ttf` with fontTools.
- **Shapes:** 20 px cards, 14 px buttons, flat pastel cards, small-caps overlines.
- **Logo:** the app icon's watercolour heart (body) and brain (mind). On the light page it's drawn with
  `mix-blend-mode: darken`, so its paper (`#F8F8F8`) vanishes into the page; in dark mode it sits on a tile.
  Two blurred gold and lavender washes behind the hero echo the watercolour.

## Before publishing

Edit `_config.yml`:

- `url`: `https://nousoma.app`, the custom domain (also in `CNAME` and in Settings → Pages).
- `app_store_url` and `app_store_id`: empty until the app is live. While empty, buttons read
  "Coming soon to the App Store", there's no Smart App Banner and no `downloadUrl` in the structured data.
- `app_store_provider_token`: the `pt=` number from an App Store Connect campaign link. Once set, every
  App Store button is a campaign link: `web-pages` (home, feature pages, Smart App Banner), `web-blog`
  (`/blog/`) or `web-breathing` (`/breathing-exercises/`). See `_includes/app-store-link.html`.
- `contact_email`: `hi@nousoma.app`, forwarded by Cloudflare Email Routing. Used on `/support/` (the app's Settings → Support link; `/contact/` redirects there), in the footer, and on the privacy and terms pages. Empty hides it.
- Pricing is hidden until the final price is decided: `/pricing/` is unpublished and no page, structured data or
  llms file mentions a price, trial or Lifetime. `app.lifetime_price` / `lifetime_display` are unused until then.
- The privacy policy and terms are the app's drafts (`docs/site/` in the app repo), rewritten for the
  site. The terms were marked "to be reviewed by a lawyer before launch": do that before going live, and
  point the app's `LegalLinks` at `/privacy/` and `/terms/`.

When the app is renamed, search the app repo, not this one: this site already says Nousoma everywhere.

## Deploy

1. Push this folder to the `main` branch of a GitHub repository.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**

`.github/workflows/pages.yml` builds and deploys on every push, and every day at 06:15 UTC, which
publishes future-dated posts. Actions are pinned to commit SHAs; Dependabot proposes updates weekly.

## Preview locally

Needs Ruby 3.x (GitHub Pages' Jekyll 3.10 doesn't run on Ruby 3.4+). With Docker:

```sh
printf 'url: "http://localhost:4010"\nfuture: true\n' > _dev_tmp.yml
docker run --rm -v "$PWD":/srv -v "$PWD/.bundle-docker":/usr/local/bundle -w /srv ruby:3.3 \
  bash -c "bundle install && bundle exec jekyll build --config _config.yml,_dev_tmp.yml -d /srv/_site"
rm -f _dev_tmp.yml
python3 -m http.server 4010 --bind 127.0.0.1 --directory _site
```

## SEO and AI agents

- **One page per search intent:** `/app-blocker/`, `/camera-rep-counter/`, `/brain-training/`,
  `/breathing-and-focus/` (layout `landing`), plus `/features/` and `/faq/` (`/pricing/` is hidden for now). Each has its own
  title, description, h1, internal links to the others and a short FAQ.
- `jekyll-seo-tag`: titles, descriptions, canonical URLs, Open Graph and Twitter cards, WebSite/BlogPosting JSON-LD.
- `_includes/structured-data.html`: `Organization`, `MobileApplication` (with a feature list; no offers while pricing is hidden),
  `BreadcrumbList`, and `FAQPage` on any page with a `faq:` list in its front matter. The same list renders the
  visible questions (`_includes/faq-list.html`), so the two can't drift.
- `sitemap.xml`, `feed.xml`, `robots.txt` (welcomes search and AI crawlers), `llms.txt` and `llms-full.txt` (source `zz-llms-full.txt`, named so it renders last)
  (generated from the pages' own content).
- Semantic HTML, one `h1` per page, descriptive link text, light and dark mode, preloaded font, explicit
  image sizes, WebP with JPEG fallback.
- `assets/images/og-image.png` is the social preview, drawn by `scripts/make-og-image.swift`.

## Writing a blog post

Add `_posts/YYYY-MM-DD-slug.md`:

```yaml
---
title: Post title
description: 150–160 characters. Used in search results, social previews, the blog list and llms.txt.
tags: [habits]
---
```

The `seo-blog-post` skill reads `.claude/seo-blog-post.md` for this site's rules.

## Rules for the content

- **No health claims** (as in the app's `docs/appstore.md`): "helps you build better habits", never "cures"
  or "reverses brain rot". Exercise and breathing pages carry a short safety note.
- Only describe what the app does today; check `docs/PROGRESS.md` in the app repo. Illustrations of app
  screens are HTML, labelled as illustrations, until real screenshots exist.

## Security

- **Content-Security-Policy** in `_includes/head.html`: `default-src 'none'` with only same-origin images,
  fonts and styles. No inline `style="…"` or `<style>`; put styles in `assets/css/main.css`.
- **Referrer policy:** `no-referrer`.
