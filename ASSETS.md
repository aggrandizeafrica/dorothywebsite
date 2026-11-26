# Assets & content checklist

The website is fully built with elegant placeholders. Replace them as Dorothy's assets arrive. **No code changes are needed for images.** Drop each file into `public/images/` using the exact filename below and it appears automatically.

## 1. Photographs → `public/images/`

Export as high-quality JPG (sRGB, about 80% quality). Keep the long edge at 2400px or less, and keep each file under about 500 KB where possible.

| Filename | Where it appears | Shape / guidance |
|---|---|---|
| `dorothy-hero-portrait.jpg` | Home hero (the most important image) | Vertical 4:5, min. 1600×2000. Professional executive portrait, eyes in the upper third, simple background. |
| `dorothy-warm-portrait.jpg` | Home, "The Woman Behind the Blue Future" | Vertical 4:5. A warm, natural portrait, smiling and approachable. |
| `dorothy-candid.jpg` | About page hero | Vertical 4:5. Candid or lifestyle portrait. |
| `dorothy-full-length.jpg` | About, chapter VI "The Leader" | Vertical (shown 4:5). Confident full-length portrait. |
| `dorothy-speaking.jpg` | Home speaking section, Leadership hero | Landscape 3:2 (cropped to 4:5 in the Leadership hero, so keep her centred). Speaking on stage or at an event. |
| `dorothy-corporate-event.jpg` | About, chapter IV "The Journey" | Landscape 3:2. Corporate event or leadership moment. |
| `dorothy-with-book.jpg` | About chapter VIII, The Book page | Vertical 4:5. Dorothy holding *The Blue Future*. |
| `blue-future-advisory.jpg` | Blue Future page | Vertical 4:5 crop. Authentic advisory or team moment (no stock handshakes). |
| `dhottie-global-work.jpg` | Dhottie Global page | Landscape 4:3. Brand or corporate work, events or the team. |
| `award-1.jpg` | Leadership → Recognition | Vertical 4:5. Award, trophy or certificate. |
| `award-2.jpg`, `award-3.jpg` | Leadership → Recognition | Landscape 16:9. Award, trophy or certificate. |

Focal point: portraits are cropped around 50% horizontally and 20–30% from the top. If a crop cuts off a face, adjust the `position` prop where that image is used (e.g. `position="50% 15%"`).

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
- [ ] Year and awarding body for **National Sales Star**, **Woman of Excellence** and the **Industry Performance Awards** (`year`, `awardedBy`)
- [ ] Exact names of the industry awards, if they should be listed individually
- [ ] Years for the milestones (founding Blue Future, Dhottie Global, book publication), added as `when`

**Copy to review with Dorothy**
- [ ] About page chapters (`src/pages/About.tsx`). The copy is written only from the confirmed biography. Dorothy may wish to add personal detail.
- [ ] Faith and family wording (chapter VII). Keep it as personal as she is comfortable with.
- [ ] Dhottie Global areas of focus (`src/pages/DhottieGlobal.tsx`). These come from the brief. Remove or rename any that don't match her real services.
- [ ] Book themes and "Why Dorothy wrote it" (`src/pages/Book.tsx`)
