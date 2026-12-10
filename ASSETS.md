# Assets & content checklist

The website is fully built. **Visitors never see an empty slot:** any photo, video or logo that has not been supplied yet is hidden, or a portrait of Dorothy that already exists stands in for it. **No code changes are needed for images.** Drop each file into `public/images/` using the exact filename below and rebuild (or redeploy), and its slot appears automatically. While `npm run dev` is running, adding a file reloads the page.

Videos appear once a link is pasted into `src/content/media.ts`. Until then their sections are hidden.

## 1. Photographs → `public/images/`

Export as high-quality JPG (sRGB, about 80% quality). Keep the long edge at 2400px or less, and keep each file under about 500 KB where possible.

| Filename | Where it appears | Shape / guidance |
|---|---|---|
| `dorothy-hero-portrait.jpg` | Home hero (the most important image) | Vertical 4:5, min. 1600×2000. Professional executive portrait, eyes in the upper third, simple background. |
| `dorothy-warm-portrait.jpg` | Home, "The Woman Behind the Blue Future" | Vertical 2:3 (full-length works well). A warm, natural portrait, smiling and approachable. |
| `dorothy-candid.jpg` | About page hero | Vertical 2:3. Candid or lifestyle portrait. |
| `dorothy-full-length.jpg` | About, chapter VI "The Leader" | Vertical 2:3. Confident full-length portrait. |
| `dorothy-seated-portrait.jpg` | Leadership page hero | Vertical 2:3. Seated full-length portrait. |
| `dorothy-speaking.jpg` | Home speaking section | Landscape 3:2. Speaking on stage or at an event. |
| `dorothy-corporate-event.jpg` | About, chapter IV "The Journey" | Landscape 3:2. Corporate event or leadership moment. |
| `dorothy-with-book.jpg` | About chapter VIII, The Book page | Vertical 4:5. Dorothy holding *The Blue Future*. |
| `dorothy-early-career.jpg` | About, chapter I "The Beginning" | Landscape 3:2. Any photo from her early insurance days (2017 onward). |
| `dorothy-speaking-2.jpg`, `dorothy-speaking-3.jpg` | Leadership → Speaking, "on stage" strip | Vertical 4:5. Additional stage, panel or audience moments. |
| `blue-future-team.jpg` | Blue Future page, About chapter V, Gallery | Landscape 3:2. Dorothy with her team. |
| `blue-future-office.jpg` | Blue Future page | Vertical 4:5. The office, reception or workspace. |
| `dhottie-global-work-1.jpg` … `-3.jpg` | Dhottie Global → Selected Work | Vertical 4:5. Brand work, events or corporate moments (only work Dhottie Global may show publicly). |
| `blue-future-advisory.jpg` | Blue Future page | Vertical 4:5 crop. Authentic advisory or team moment (no stock handshakes). |
| `dhottie-global-work.jpg` | Dhottie Global page | Landscape 4:3. Brand or corporate work, events or the team. |
| `certificate-liberty-2018.jpg` | Leadership → Recognition | Liberty Certificate of Recognition, 2018 Academy Contest. Upright, cropped to the certificate. |
| `certificate-aki-aaya-2018.jpg` | Leadership → Recognition | AKI Agents of the Year Awards 2018 Qualifier |
| `certificate-aki-2019.jpg` | Leadership → Recognition | AKI Awards 2019 Qualifier |
| `certificate-aki-2021.jpg` | Leadership → Recognition | AKI Awards 2021 Certificate of Commendation |

Focal point: portraits are cropped around 50% horizontally and 20–30% from the top. If a crop cuts off a face, adjust the `position` prop where that image is used (e.g. `position="50% 15%"`).

## 1b. Gallery → `public/images/gallery/`

The Gallery page (`/gallery`) already shows all the portraits, certificates and page photos listed above. It also has extra slots in `public/images/gallery/`:

| Filenames | Category |
|---|---|
| `portrait-06.jpg`, `portrait-07.jpg`, `portrait-08.jpg` | Portraits |
| `event-01.jpg` (vertical), `event-02.jpg`, `event-03.jpg` (landscape) | Speaking & Events |
| `community-01.jpg` | Business & Community |
| `book-01.jpg` | The Book |

To add more photos, or to add captions, edit `src/content/gallery.ts`. Each entry has a file, a category, a shape (`portrait`, `landscape` or `square`) and an optional caption. Only use captions with confirmed details. If a photo shows other people, make sure they are happy to appear on the website.

## 2. Book cover → `public/images/book-cover.jpg`
Front cover only, flat (not a mockup), 2:3 ratio, min. 1200×1800. The site adds the 3D presentation and shadow itself.

## 3. Logos → `public/images/`
| Filename | Notes |
|---|---|
| `blue-future-logo.png` | Transparent PNG. A **light/white version** is needed because it sits on navy. |
| `dhottie-global-logo.png` | Transparent PNG, dark version (it sits on ivory and white). |

Until these files are added, refined typographic wordmarks are shown. To use SVG logos, change the filename in `src/content/media.ts`.

## 4. Video links → `src/content/media.ts` (`videos`)
Paste a YouTube, Vimeo or direct `.mp4` link into each `url`:

| Key | Where it appears | Optional poster image |
|---|---|---|
| `introduction` | Home, "In Her Own Words" | `video-poster-introduction.jpg` (16:9) |
| `speakingReel` | Leadership, Speaking Topics | `video-poster-speaking.jpg` (16:9) |
| `bookFilm` | The Book page | `video-poster-book.jpg` (16:9) |

Videos load only when a visitor presses play. This keeps the site fast and avoids loading YouTube or Vimeo tracking until then.

## 5. Facts & details still to confirm → `src/content/`

Nothing below has been invented. Each field stays hidden until it is filled in.

**`src/content/site.ts`**
- [ ] Contact email, phone and WhatsApp link
- [ ] Social profiles (LinkedIn, Instagram, Facebook, YouTube…)
- [ ] Blue Future website (if separate) and **regulatory/licensing statement**
- [ ] Dhottie Global website (if separate)
- [ ] Book: publisher, year, ISBN, formats, page count, **where to buy** (purchase links replace the "Enquire About the Book" button). Adding an ISBN or publisher also switches on Book structured data for Google.

**`src/content/achievements.ts`**
- [x] Liberty 2018 Academy Contest and AKI 2018 / 2019 / 2021 recognition (added from the certificates)
- [ ] Year and awarding body for **National Sales Star** and **Woman of Excellence** (`year`, `awardedBy`)
- [ ] **Fourth AKI award:** Dorothy confirmed four AKI awards. Three are dated (2018, 2019, 2021); add the year and title of the fourth, plus a photo of its certificate if available
- [x] October 2026: promoted to Unit Manager at ICEA LION (added to the About story, milestones and search data)
- [ ] Years for the milestones (founding Blue Future, Dhottie Global, book publication), added as `when`

**Copy to review with Dorothy**
- [ ] About page chapters (`src/pages/About.tsx`). The copy is written only from the confirmed biography. Dorothy may wish to add personal detail.
- [ ] Faith and family wording (chapter VII). Keep it as personal as she is comfortable with.
- [ ] Dhottie Global areas of focus (`src/pages/DhottieGlobal.tsx`). These come from the brief. Remove or rename any that don't match her real services.
- [ ] Book themes and "Why Dorothy wrote it" (`src/pages/Book.tsx`)
