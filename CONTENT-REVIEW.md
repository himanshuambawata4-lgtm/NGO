# Content review before launch

The new site uses every fact from the current website. To reach 31 pages, it also adds general, well-established
information (what autism is, what an IEP is, and so on) and a few details that were **not** on the current site.
Please confirm or correct the items below. Everything is edited directly in the HTML files; use "Replace in files"
(VS Code: `Ctrl+Shift+H`) for anything that appears on many pages.

## 1. Facts taken from the current site (already correct)

- Name, logos (English and Samriddhi Shala), taglines and all original wording
- Since 2005 / 20+ years; centres in Lucknow and Noida
- Dr. Swati Suri Katiyal, Secretary cum Centre Head and founder; qualifications: Ph.D., M.A. Edu., M.A. Child Care & Education, B.Ed., M.A. Psychology, DSE (MR), MBA (Education)
- Phones 94150 93739, 09307230848, landline 0522-4245447; email calltosamriddhi@gmail.com
- Head office: C-87, Sector B, Aliganj, near Aliganj Police Station, Lucknow 226024. Branch: C-48, Sector 105, Noida 201301
- Programmes: early intervention, special education, vocational readiness (scissor skills, beads in clay, tape removal, stickers, pasta threading)
- Facebook (calltosamriddhi) and Instagram (@samriddhialearning) links, the three Facebook videos/posts, Google Analytics ID G-MTYXFMH4K1

## 2. Please confirm (added from public listings or reasonable assumptions)

| Item | Where it appears | What to do if wrong |
|---|---|---|
| **Speech & communication therapy** is offered | `programmes/speech-therapy/`, menus, home, support finder | A public review of the centre mentions speech therapy. If not offered, delete the folder, remove its links from the menu/footer (Replace in files), its `<url>` from `sitemap.xml`, its line from `llms.txt`, and its entry in the support finder data (`<script id="finder-data">` on the home, programmes and who-we-support pages, plus `byAge`/`byNeed` in `assets/js/main.js`). Update “8 programmes” on the home page. |
| **Occupational therapy** is offered | `programmes/occupational-therapy/` | Same as above. |
| **Conditions supported**: autism, ADHD, learning disabilities, intellectual disability / Down syndrome, developmental delay | `who-we-support/…`, typewriter line on the home page | Taken from a public profile of the founder and the DSE (MR) qualification. Remove any you do not support (folder, menu links, sitemap), and edit the `data-typed="…"` word list in `index.html`. |
| **WhatsApp** on 94150 93739 | Top bar, mobile bar, contact, social tiles | If this number is not on WhatsApp, remove the `wa.me` links (search for `wa.me`). |
| **Languages: English & Hindi** | About page, structured data | Edit the text on `about/index.html` and `availableLanguage` in the JSON-LD blocks. |
| **Non-profit / NGO** status | Many pages | A public CSR directory lists Samriddhi as a registered society. Consider adding your registration number, and 12A/80G status if you have it, to the About and Get involved pages: donors look for this. |
| **Nearby areas** listed on centre pages (Kapoorthala, Vikas Nagar, Jankipuram, Sector 104, 108…) | `centres/lucknow/`, `centres/noida/` | Edit the lists on those pages. |
| **Fees** are described only as “shared after assessment” | Admissions, FAQ | Add real fee ranges if you are comfortable: it builds trust and answers a common search. |
| **Visits by appointment** (no opening hours given) | Centre pages | Add your real opening days and hours; Google uses them for local search. |
| **Medal win at state Paralympic games** (public CSR listing) | Not used | If true, it is a strong story to add to the Stories section. |

## 3. Things only you can add (big SEO wins)

1. **Your own domain** (e.g. samriddhifoundation.org): replace `https://samriddhi-learning.bolt.host` in all files, then deploy.
2. **YouTube channel**: add it next to the Facebook and Instagram links (top bar, footer, social tiles) and to the `sameAs` list in the JSON-LD.
3. **Real photos** of your centres, classrooms, teachers and activities (with parents’ written consent). Right now the site uses the one activity poster from the current site, and the six small classroom photos cut from it. The redesign leaves room for photos throughout. Photos of real learners and staff are the single biggest trust upgrade. See "Adding your own photos" in `README.md`.
4. **Google Business Profile** for both centres, with exactly the same name, address and phone as on the site. This is the most important step for “special school near me” searches.
5. **Google Search Console + Bing Webmaster Tools**: verify the domain and submit `/sitemap.xml`.
6. **Enquiry form delivery**: add a `data-endpoint` from a free form service (Web3Forms or Formspree) to the form in `contact/index.html` (see README).
7. **Team page**: names, roles and qualifications of your educators and therapists strengthen trust (E-E-A-T) a lot.
8. **Regular stories**: one new story or parent guide a month (copy a folder in `stories/`) keeps Google crawling the site and gives AI assistants more to cite.
9. **Reviews**: ask happy families to review you on Google. Reviews feed local rankings and AI answers.

## 4. Wording changed in the redesign (please check)

- Slogan-style headings were replaced with plain descriptions, for example "Room to learn. Space to grow." became
  "Eight programmes, planned around each child", and "Small moments. Big meaning." became "From our classrooms".
- The original taglines are kept but used once each, where they read naturally: "Every small step is a big beginning."
  introduces the admission steps on the home page, "When a learner feels seen, they begin to see what is possible." sits
  beside the founder, and "Learning with purpose. Living with possibility." stays in the footer.
- The quote boxes that repeated these lines on all eight programme pages were removed.
- The home page now opens with: "Special education and therapy for children who learn differently." Please confirm that
  you are happy with the word "differently" (it echoes your own line "Learning differently. Living fully.").
- The home page facts strip says: since 2005, two centres, 8 programmes, led by Dr. Swati Suri Katiyal. All are taken
  from the existing content. No numbers, testimonials or stories were added.
