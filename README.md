# Samriddhi – A Learning Foundation: website

A fast, carefully art-directed website (28 pages + 404) for Samriddhi, built from the content of
https://samriddhi-learning.bolt.host/. It is written in plain **HTML, CSS and JavaScript**: no
frameworks, no build step, no Python and no Node. Edit the files and upload the folder.

## Folder layout

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `about/`, `programmes/`, `centres/`, `stories/`, `admissions/`, `faq/`, `get-involved/`, `donate/`, `gallery/`, `contact/`, `privacy-policy/` | One folder per page, each with its own `index.html` (clean URLs such as `/programmes/speech-therapy/`) |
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
  new file. Replace `style.css?v=d01c57` (or `main.js?v=c37a05`) in all files with any new value, e.g. `style.css?v=2`.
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

## Donations: the pop-up and the donate page

**The pop-up.** Visitors see a short "Will you support our work?" box 5 seconds after the **home page** is opened or
reloaded. It does not appear on any other page.
On computers it appears in the middle of the screen; on phones it sits above the bottom bar so the page stays usable.
To change the delay, edit `DELAY = 5000` (milliseconds) in
`assets/js/main.js`. To switch it off, delete the
`<dialog class="donate-pop" …>…</dialog>` block from `index.html`.

**The donate page** (`donate/index.html`) has four tabs: UPI, Card / net banking, Bank transfer and Cheque / DD. Every
detail still shows "Coming soon" or "To be added". The easiest route is to send Claude the details and the page will be
rebuilt with them. To do it by hand:

- **UPI:** save the QR code as `assets/img/upi-qr.png` (square, at least 600 × 600 px). Replace
  `<div class="qr-placeholder" …>…</div>` with
  `<img src="../assets/img/upi-qr.png" alt="UPI QR code for donations to Samriddhi" width="600" height="600">`, replace
  `<span class="upi-id is-placeholder">Coming soon</span>` with `<code class="upi-id">your-id@bank</code>` and
  `<button class="btn btn-ghost btn-sm" type="button" data-copy="your-id@bank">Copy</button>`, and delete
  `<p class="upi-soon">…</p>`.
- **Card / net banking:** a website cannot take card payments safely by itself. Sign up with a payment gateway that
  works with non-profits (Razorpay, PayU, Cashfree or Instamojo), create a "payment page" or "payment link" there, and
  replace the grey "Coming soon" box with a button to that link. Card details are then typed on the gateway's own
  secure page, never on this site.
- **Bank transfer:** replace each `<span class="tba">To be added</span>` with the account name, bank, branch, account
  number, IFSC code and account type.
- **Cheque / DD:** replace "To be added" with the name cheques should be made payable to.

Test the UPI QR code with your own phone and check the payee name before you share the page.

## Photos

The site uses 33 photos of Samriddhi's own classrooms, therapy room and outings, kept in `assets/img/photos/`. Each photo
comes in two sizes (`-480.webp` for phones, `-960.webp` for larger screens), cropped to 3:4, with all hidden data
(location, camera, date) removed. Where they appear:

| Where | Photos |
|---|---|
| Home page, first screen | Water play and colour identification (early intervention) |
| Each programme page, "Inside…" section | Early intervention (5), special education (6), vocational (6), life skills / ADL (5), OT (3), NIOS & OBE (5) |
| `programmes/`, the services page | 21 photos: six in the banner, four for education, two for music and celebrations, three for OT, and a slider of six for vocational training |
| `gallery/`, the photo gallery | All 33, grouped by programme, plus celebrations and events. Tap a photo to see it larger |
| Home, About and founder pages, founder section | The founder's photo, `assets/img/founder-600.webp` and `founder-360.webp` |
| About, Get involved, Donate, donation pop-up | The celebration, the dance event, the shape puzzle, the practice shop |

Two of the 36 photos supplied were exact copies of others and one showed a child's name on a worksheet, so those three
are not used.

**Adding more photos.** Copy them from your phone to the laptop (Google Drive, a USB cable, or WhatsApp to yourself sent as
a *document* so the quality stays high). Put them in `photos-to-add/` with names that say what each shows (for example
`ot-swing.jpg`), and ask Claude to add them. Claude will crop, resize and convert them, remove hidden location data,
write descriptions and captions, and add them to the right page and to the gallery. `photos-to-add/` is never uploaded
to GitHub. Only use photos you have parents' permission to publish, and avoid photos that show a child's name.

**By hand:** save a 960 × 1280 px WebP in `assets/img/photos/` and copy one of the existing `<figure>` blocks on the
gallery page, changing the file name, the `alt` text (what is happening in the photo) and the caption.

## SEO, AEO and GEO (built in)

- Unique `<title>` (≤65 characters) and meta description (110–165) on every page; one `<h1>` per page; clean heading order.
- Canonical URLs, `hreflang="en-IN"`, Open Graph and Twitter cards with a 1200×630 share image.
- Breadcrumbs and dense internal links (menus, related services, footer).
- Structured data (JSON-LD) on every page: `NGO` + `EducationalOrganization`, founder `Person` with credentials,
  `Service` per programme, `LocalBusiness` per centre, `FAQPage`, `BreadcrumbList`, `BlogPosting`, Wikipedia entity links.
- Quick-answer boxes, question-style headings and FAQs on 25+ pages for featured snippets and voice (`speakable`).
- `llms.txt` / `llms-full.txt` and a `robots.txt` that welcomes GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others.
- Local SEO: the same name, address and phone on every page, Lucknow and Noida centre pages, `geo` meta tags and map links.
- Speed: no frameworks, WebP images with fixed sizes, hero image preloaded, videos/maps/analytics load only when needed.
