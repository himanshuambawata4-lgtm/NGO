# Samriddhi – A Learning Foundation: website

A fast, carefully art-directed website (31 pages + 404) for Samriddhi, built from the content of
https://samriddhi-learning.bolt.host/. It is written in plain **HTML, CSS and JavaScript**: no
frameworks, no build step, no Python and no Node. Edit the files and upload the folder.

## Folder layout

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `about/`, `programmes/`, `who-we-support/`, `centres/`, `stories/`, `admissions/`, `faq/`, `get-involved/`, `contact/`, `privacy-policy/` | One folder per page, each with its own `index.html` (clean URLs such as `/programmes/speech-therapy/`) |
| `404.html` | "Page not found" page |
| `assets/css/style.css` | The whole design: colours, type, layout, the gentle scroll fade |
| `assets/js/main.js` | All interactivity: menu, support finder, filters, carousel, FAQ, videos, maps, form, scroll fade |
| `assets/img/` | Logos, the activity poster (`vocational-group.*`), the six classroom photos cut from it (`vocational-photos.*`), icons and the social-share image (`og-image.jpg`) |
| `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `site.webmanifest` | Files for Google, Bing and AI assistants |
| `_headers`, `.htaccess` | Hosting settings (caching, HTTPS, security). `_headers` is for Netlify/Cloudflare, `.htaccess` for Apache/cPanel/Hostinger |
| `source-assets/` | The original images downloaded from the current site (not used by the pages) |
| `CONTENT-REVIEW.md` | Facts to confirm before launch, and next steps for SEO |
| `DESIGN-DIRECTION.md` | The design audit and the visual direction the site follows |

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
- **Colours and fonts:** change the variables at the top of `assets/css/style.css` (`--paper`, `--sand`, `--ink`, `--rust`,
  `--marigold`, `--river`, `--serif`, `--sans`). The whole site follows. Keep body text at least 4.5:1 contrast against its background.
- **After editing `style.css` or `main.js`:** change the version number after `?v=` in the pages so returning visitors get the
  new file. Replace `style.css?v=77cf8f` (or `main.js?v=390e67`) in all files with any new value, e.g. `style.css?v=2`.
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

## Design

The full reasoning is in `DESIGN-DIRECTION.md`. In short:

- **Colour:** warm paper (`#FBF8F3`) and sand, deep ink (`#1D2B33`) for headings and the dark contact band, and the two
  colours of the logo: a deepened orange (rust `#A8481A`) for buttons and labels, the logo's marigold for thin rules,
  and a deepened logo blue for links. No gradients. Every text colour passes WCAG AA contrast.
- **Type:** Literata (a warm book serif) for headings, and Atkinson Hyperlegible Next for body text. Atkinson was designed
  by the Braille Institute so that similar letters and numbers cannot be confused, which is why zeros carry a small slash.
  Both load from Google Fonts without blocking the page.
- **Layout:** ruled lists and open text columns instead of grids of boxed cards, asymmetric section headings, and one
  dark band per page with the phone numbers set large. Only real tools (the support finder, the form, maps, story cards)
  sit in a frame.
- **Motion:** sections fade in gently once as they reach the screen, and FAQs open smoothly. Nothing floats, tilts or loops.
  Visitors who ask their device to reduce motion see no animation at all.
- **Interactive:** a **support finder** (pick age and needs → suggested programmes), programme **filters** by age,
  a stories **carousel** (arrows or drag), click-to-load Facebook videos and Google Maps, and a full-screen mobile menu
  with a sticky Call / WhatsApp / Enquire bar. All content stays readable without JavaScript.

## Adding your own photos

The site currently shows the only real photographs available: the vocational group poster from the Facebook page, and
the six classroom photos cut from it. Real photos of your classrooms, teachers, therapy rooms and activities (taken with
parents' written consent) are the biggest improvement still to make. No stock photos are used, and none should be.

1. Export each photo at least **1200 px wide**, saved as WebP (and JPG as a fallback if you like), into `assets/img/`.
2. Use the photo block that is already in the pages, and change the file, size, description and caption:

```html
<figure class="photo mounted">
  <img src="../assets/img/your-photo.webp" alt="Describe what is happening, e.g. A teacher and a learner sorting coins at a table"
       width="1200" height="800" loading="lazy" decoding="async">
  <figcaption>A short, honest caption: who, what and where.</figcaption>
</figure>
```

3. Write `alt` text that describes the scene, and a caption that says what really happened. Don't name children without
   their parents' permission.
4. Good places for photos: the home page first screen (in place of the poster), "How Samriddhi began" on the About page,
   each centre page (the building and the rooms), and the "Families as partners" part of each programme page.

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
