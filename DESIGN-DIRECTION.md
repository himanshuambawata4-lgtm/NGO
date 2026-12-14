# Design audit and direction

## Part 1: Audit. Five reasons the site looked template-made

1. **Gradients everywhere.** Violet-to-blue gradients ran through the buttons, icon tiles, numbers, step badges, the call-to-action band and individual words in headings ("big", "Space to grow"). Behind them sat blurred colour "aurora" blobs, dotted grids and frosted glass. Gradient text and blurry blob backgrounds are among the most recognisable signs of an AI-generated landing page. None of these colours came from Samriddhi's own identity.
2. **One section pattern repeated about 80 times.** Almost every section was a pill-shaped eyebrow, then a heading, then a grey lead paragraph, then a grid of identical rounded white cards. Each card had an icon tile, a title, two lines of text and "Learn more →". The home page alone had 30 such cards. Every element was rounded (22–42 px) and every element had a shadow, so nothing stood out and the page had no rhythm.
3. **Generic, single-voice typography.** One geometric sans-serif (Plus Jakarta Sans) was used at extra-bold weight with tight letter-spacing, plus uppercase letter-spaced labels with a dot. That is the default look of a SaaS template. Nothing in the type spoke of education, care or India.
4. **Motion as decoration.** There were floating stat chips, orbiting dots, a morphing blob, a typewriter line, an endless ticker, cards that tilt toward the cursor, magnetic and rippling buttons, sparkles, pulsing dots and a spinning rainbow ring around the founder's initials. Every inner page had a spinning "orb" icon. None of this helped a parent understand anything.
5. **Slogans instead of substance, and icons instead of people.** Headings were taglines ("Room to learn. Space to grow.", "Small moments. Big meaning.", "Different minds. Equal possibility."). The same slogans came back as big dark quote boxes on eight programme pages. The only real photograph was treated like a product shot with stickers floating over it. Abstract icons, gradients and initials stood in for people. The first screen said "Every small step is a big beginning" before it said what Samriddhi actually is.

## Part 2: Direction. "A well-made prospectus from a Lucknow school"

The site should feel like the printed prospectus or annual report of a long-standing, respected Indian school. It should be warm, plainly written, carefully typeset, and about people. It should feel made by a team that has done this work every day since 2005.

### Identity and colour: taken from the logo, not invented

| Role | Colour | Use |
|---|---|---|
| Paper | `#FBF8F3` | Page background: warm, like good paper |
| Sand | `#F3ECE1` | Alternate bands and the support finder |
| Ink | `#1D2B33` | Headings, the dark contact band, the footer |
| Text | `#3A4950` | Body copy (8.8:1 contrast) |
| Rust | `#A8481A` | Buttons, labels, numerals (deepened from the logo's sun; white text on it passes AA at 5.8:1) |
| Marigold | `#E3901F` | The logo's sun: thin rules and small marks only, never text |
| River blue | `#1F5F8A` | Text links (from the logo's blue figure) |

There are no gradients. Colour is used flat and sparingly, so rust means "act here".

### Typography: chosen for this audience

- **Atkinson Hyperlegible Next** for body text and the interface. It was designed by the Braille Institute for readers with low vision, with letters that cannot be confused (I/l/1, 0/O). It is a deliberate choice for an organisation that works with learning differences, and many parents read on small phones.
- **Literata** for headings. It is a warm, bookish serif made for long reading and has proper italics, which give emphasis instead of gradient text.
- The hierarchy comes from contrasting these two faces, not from heavier weights. Labels are small and rust-coloured, never pills.

### Layout: varied, asymmetric, fewer boxes

- An asymmetric 12-column grid. Many sections put a narrow label or heading column on the left and wide content on the right, like a printed report.
- Lists replace card grids. Programmes, conditions and related links become numbered or ruled lists with hairline dividers. Values and focus areas become open columns under a thin rule, with no boxes.
- Only real containers keep a frame: the support finder, the enquiry form, a story card, a map. Radii are small (6–12 px) and shadows are almost gone.
- Section backgrounds alternate between paper and sand. There is one full-width ink band per page: the "talk to us" band, with the phone numbers set large.

### Photography

The only genuine photographs available are the six photographs of learners in the vocational group poster from the current site. It is now shown at honest size with a plain caption: no tilt, no stickers, no 3D effect. It appears where it belongs (home, About, Vocational Readiness, the vocational story). The layout has places ready for real photos of classrooms, educators and activities, and the README explains how to add them. **No stock photography is used, and none is faked.** Sending real photos (taken with parents' consent) is the single biggest improvement still to come.

### Words

- Headings say what a section is about ("Twenty years of everyday work with children and families", "How admission works", "Visit us in Lucknow or Noida").
- The original taglines are kept, each used once where it reads naturally: the photo caption, the founder section, the footer. The eight repeated quote boxes are gone.
- No new claims, numbers, testimonials or stories were added.

### Motion

- Kept: a short fade-in as sections enter the screen (once), the smooth FAQ open and close, the menu, link underlines and button colour changes.
- Removed: floating chips, orbits, blobs, typewriter, ticker, tilt, spotlight, magnetic and ripple buttons, sparkles, pulsing dots, the reading-progress bar and the header hiding on scroll.
- Everything respects "reduce motion".

### First screen

Within the first screen a visitor should know:

- **Who Samriddhi is:** a non-profit special education and therapy foundation.
- **Who it serves:** children and young adults with autism, ADHD, learning disabilities, intellectual disability and developmental delay, and their families.
- **Where it is:** Lucknow (Aliganj) and Noida (Sector 105), since 2005.
- **How to get in touch:** both phone numbers, WhatsApp and "Book a visit".

### Preserved

All 31 pages, URLs, menus, the support finder, programme filters, the stories carousel, FAQs, click-to-load videos and maps, the enquiry form, the mobile action bar, structured data, sitemap and every contact detail.
