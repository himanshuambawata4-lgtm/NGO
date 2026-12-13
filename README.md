# Samriddhi – A Learning Foundation: website

A fast, modern, animated website (31 pages + 404) for Samriddhi, built from the content of
https://samriddhi-learning.bolt.host/. It is written in plain **HTML, CSS and JavaScript**: no
frameworks, no build step, no Python and no Node. Edit the files and upload the folder.

## Folder layout

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `about/`, `programmes/`, `who-we-support/`, `centres/`, `stories/`, `admissions/`, `faq/`, `get-involved/`, `contact/`, `privacy-policy/` | One folder per page, each with its own `index.html` (clean URLs such as `/programmes/speech-therapy/`) |
| `404.html` | "Page not found" page |
| `assets/css/style.css` | The whole design: colours, layout, animations |
| `assets/js/main.js` | All interactivity: menu, scroll animations, support finder, filters, carousel, FAQ, videos, maps, form |
| `assets/img/` | Logos, the activity poster, icons and the social-share image (`og-image.jpg`) |
| `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `site.webmanifest` | Files for Google, Bing and AI assistants |
| `_headers`, `.htaccess` | Hosting settings (caching, HTTPS, security). `_headers` is for Netlify/Cloudflare, `.htaccess` for Apache/cPanel/Hostinger |
| `source-assets/` | The original images downloaded from the current site (not used by the pages) |
| `CONTENT-REVIEW.md` | Facts to confirm before launch, and next steps for SEO |

## Preview

Double-click `index.html` to open it in your browser. For the most accurate preview (exactly like a
real web host), run a small local server in this folder and open http://localhost:8090:

```powershell
python -m http.server 8090
```

## How to edit

- **Text on a page:** open that page's `index.html` and edit the text. Every page is formatted and indented so it is easy to read.
- **Header, menu and footer** are repeated in every page (good for SEO and speed). To change them everywhere, use
  "Find in files / Replace in files" in your editor (VS Code: `Ctrl+Shift+H`).
- **Phone, email or address:** find and replace across all files (this also updates the structured data Google reads).
- **Colours:** change the variables at the top of `assets/css/style.css` (`--primary`, `--sky`, `--mint`, `--sun`, `--rose`
  and the `--grad…` gradients). The whole site follows.
- **After editing `style.css` or `main.js`:** change the version number after `?v=` in the pages so returning visitors get the
  new file. Replace `style.css?v=ec7faf` (or `main.js?v=516cdc`) in all files with any new value, e.g. `style.css?v=2`.
- **Enquiry form delivery:** right now the form opens the visitor's email app with the message filled in. For direct
  delivery to your inbox, create a free form endpoint (for example Web3Forms or Formspree) and add
  `data-endpoint="https://…your endpoint…"` to the `<form id="enquiry-form" …>` tag in `contact/index.html`.
- **Live domain:** when you move to your own domain, find and replace `https://samriddhi-learning.bolt.host` in all files
  (canonical links, social tags, structured data, `sitemap.xml`, `robots.txt`, `llms.txt`).
- **Adding a page:** copy the folder of a similar page, then update its `<title>`, meta description, canonical and
  `og:url` links, the JSON-LD block, the `<h1>` and the content. Add the new URL to `sitemap.xml`, `llms.txt` and, if
  needed, the menu and footer.

## Deploy

- **Netlify / Cloudflare Pages / Vercel:** upload this folder (you can leave out `source-assets/`, `README.md` and `CONTENT-REVIEW.md`).
- **Hostinger / cPanel / any Apache host:** upload the contents into `public_html/`. `.htaccess` forces HTTPS, enables
  compression and caching and serves the 404 page.

After launch, submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Design and interactivity

- Calm, friendly palette: soft violet, sky blue and mint, with warm sunshine and rose accents taken from the logo.
- Plus Jakarta Sans font, loaded without blocking the page.
- Live motion: drifting colour "aurora" backgrounds, a morphing blob and orbiting rings behind the hero image,
  floating glass badges that follow the mouse, a 3D-tilting hero photo, a typewriter line naming the conditions supported,
  an endless programmes ticker, counting numbers and a wave divider.
- Scroll effects: sections fade and slide in one by one, the "how it works" timeline fills in, a gradient reading-progress
  bar, a glass header that hides when you scroll down and comes back when you scroll up, and a back-to-top button with a progress ring.
- Interactive: a **support finder** (pick age and needs → suggested programmes), programme **filters** by age,
  a draggable stories **carousel**, smooth FAQ accordions, cards with cursor spotlight and tilt, magnetic and rippling buttons,
  click-to-load Facebook videos and Google Maps, and a full-screen mobile menu with a sticky Call / WhatsApp / Enquire bar.
- Respects "reduce motion" settings; all content stays readable without JavaScript.

## SEO, AEO and GEO (built in)

- Unique `<title>` (≤65 characters) and meta description (110–165) on every page; one `<h1>` per page; clean heading order.
- Canonical URLs, `hreflang="en-IN"`, Open Graph and Twitter cards with a 1200×630 share image.
- Breadcrumbs and dense internal links (menus, related programmes, related conditions, footer).
- Structured data (JSON-LD) on every page: `NGO` + `EducationalOrganization`, founder `Person` with credentials,
  `Service` per programme, `LocalBusiness` per centre, `FAQPage`, `BreadcrumbList`, `BlogPosting`, Wikipedia entity links.
- Quick-answer boxes, question-style headings and FAQs on 25+ pages for featured snippets and voice (`speakable`).
- `llms.txt` / `llms-full.txt` and a `robots.txt` that welcomes GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others.
- Local SEO: the same name, address and phone on every page, Lucknow and Noida centre pages, `geo` meta tags and map links.
- Speed: no frameworks, WebP images with fixed sizes, hero image preloaded, videos/maps/analytics load only when needed.
