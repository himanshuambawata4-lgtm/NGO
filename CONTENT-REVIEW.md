# Content review before launch

The new site uses every fact from the current website. To reach 31 pages, it also adds general, well-established
information (what autism is, what an IEP is, and so on) and a few details that were **not** on the current site.
Please confirm or correct the items below. Everything is edited directly in the HTML files; use "Replace in files"
(VS Code: `Ctrl+Shift+H`) for anything that appears on many pages.

## 1. Facts taken from the current site (already correct)

- Name, logos (English and Samriddhi Shala), taglines and all original wording
- Since 2016 (corrected from 2005 by the founder); centres in Lucknow and Noida
- Dr. Swati Suri Katiyal, Secretary cum Centre Head and founder; qualifications: Ph.D., M.A. Edu., M.A. Child Care & Education, B.Ed., M.A. Psychology, DSE (IDD), MBA (Education)
- Phones 94150 93739, 09307230848, landline 0522-4245447; email calltosamriddhi@gmail.com
- Head office: C-87, Sector B, Aliganj, near Aliganj Police Station, Lucknow 226024. Branch: C-48, Sector 105, Noida 201301
- Programmes: early intervention, special education, vocational readiness (scissor skills, beads in clay, tape removal, stickers, pasta threading)
- Facebook (calltosamriddhi) and Instagram (@samriddhialearning) links, the three Facebook videos/posts, Google Analytics ID G-MTYXFMH4K1

## 2. Please confirm (added from public listings or reasonable assumptions)

| Item | Where it appears | What to do if wrong |
|---|---|---|
| **Speech & communication therapy** is offered | `programmes/speech-therapy/`, menus, home, support finder | A public review of the centre mentions speech therapy. If not offered, delete the folder, remove its links from the menu/footer (Replace in files), its `<url>` from `sitemap.xml`, its line from `llms.txt`, and its entry in the support finder data (`<script id="finder-data">` on the home, programmes and who-we-support pages, plus `byAge`/`byNeed` in `assets/js/main.js`). Update “8 programmes” on the home page. |
| **Occupational therapy** is offered | `programmes/occupational-therapy/` | Same as above. |
| **Conditions supported**: autism, ADHD, learning disabilities, intellectual disability / Down syndrome, developmental delay | Centre pages, service pages, FAQs, search descriptions | Taken from a public profile of the founder and the DSE (IDD) qualification. Remove any you do not support from the text. |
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
3. **More real photos** of your centres (the buildings, the rooms), teachers and therapists. 33 activity photos are now on the site; photos of the Lucknow and Noida centres themselves would help the centre pages. See "Photos" in `README.md`.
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
- The home page facts strip says: since 2016, two centres, 8 programmes, led by Dr. Swati Suri Katiyal. All are taken
  from the existing content. No numbers, testimonials or stories were added.

## 5. New in this update (please confirm)

**Donate page (`/donate/`) and the donation pop-up**
- **UPI:** the QR code comes from Samriddhi's fee poster and pays the Axis Bank account at Aliganj Sector K. Make one small test
  payment, and confirm that donations may go to the same account as fees.
- **Card / net banking:** do you have (or want) a payment gateway account (Razorpay, PayU, Cashfree, Instamojo)? Send
  the payment page link. Gateways usually ask for the trust or society registration, PAN and a bank account in the
  organisation's name.
- **Bank transfer:** shows the Bank of Baroda account at BN Road, Lucknow, so UPI and bank transfer reach two different accounts.
  Confirm this is what you want. The account type (savings or current) is not shown because it was not given.
- **Cheques** are payable to "Samriddhi A Learning Foundation", the name on the bank account. The page tells donors to post them
  to the Aliganj, Lucknow head office: confirm that address is right for cheques.
- **The pop-up** says donations help pay for learning materials, therapy resources and vocational activities. Change
  this if your funds are used differently. It appears 5 seconds after the home page is opened or reloaded, and on no other page.
- Does Samriddhi have **80G and 12A** registration? If yes, share the numbers and we will add a tax-benefit note and an FAQ.
- Do you send **receipts** to donors? If yes, the page can say so. It does not promise receipts today.
- Remove any payment method you do not want to offer.

**Programmes**
- New page: **NIOS & OBE Open Schooling** (`/programmes/nios-obe/`). Please confirm:
  - Which levels you support (OBE Levels A, B, C; NIOS Secondary Class 10; Senior Secondary Class 12).
  - Whether Samriddhi is an NIOS **Accredited Institution (study centre)**. The page does not claim this.
  - Whether you help families with NIOS registration and forms, and at which centre(s).
- Renamed for clarity: "Life Skills & Daily Living (ADL)" and "Occupational Therapy (OT)".
- Your six main services now come first in menus and lists: Early Intervention, Special Education, Vocational
  Readiness, ADL, OT, NIOS/OBE. Speech therapy, assessment and parent guidance are kept after them. Tell us if any of
  these three should be removed.
- NIOS facts used on the page (levels, exam support for learners with disabilities) come from NIOS's own published
  documents. NIOS rules change each session, so the page tells families to check the current prospectus.

**Photos (please check)**
- Please confirm you have **parents' permission** to publish every photo of a child or young adult now on the site,
  including on the new photo gallery page (`/gallery/`). If a family says no, tell us which photo and it will be removed.
- Captions only describe what the photo shows (for example "Ironing." or "Bear walks on the mat in the therapy room.").
  They do not name anyone or say which centre a photo was taken at. Tell us if you would like either added.
- Not used: `NIOS3.jpeg` (a copy of `NIOS2.jpeg`), the 1.48.19 PM WhatsApp photo (a copy of `NIOS4.jpeg`), and
  `SPEACIAL 9.jpeg` (a child's first name is readable on the worksheet).
- The home page's first screen now shows a classroom photo instead of the Facebook poster. The poster is still on the
  vocational programme page.

**Services page (`/programmes/`), rebuilt to follow the layout of umangindia.org/services**
- The layout follows that page; the words, photos and facts are Samriddhi's own. As asked, there is no "Future Change
  Agents" section and no speech therapy on this page. The separate speech therapy page and its menu link are unchanged.
- **Not included, because we do not know if Samriddhi offers them:** physiotherapy, sports camps or competitions, a
  production unit that sells products, job placement, distance learning for families outside the city, work with
  mainstream schools, and teacher training. If you do any of these, send the details and we will add them.
- **Music, dance and celebrations** uses the two event photos we have. Names of yearly events, festivals, outings or
  workshops, and more photos, would make this section stronger.
- The menu, footer, breadcrumbs, headings and links now say "Services" instead of "Programmes". The page addresses still
  use `/programmes/`, so links already shared or indexed keep working.

**"Who we support" removed**
- The overview page and the five condition pages (autism, ADHD, learning disabilities, intellectual disability and
  developmental delay) are deleted, along with the menu item, footer list, home page section, the lists on the centre and
  service pages, and their entries in the sitemap and AI text files.
- Ordinary sentences that mention these conditions are still there, because they describe who Samriddhi works with.
- The pages can be brought back from the Git history (commit `22b6e5b`).
