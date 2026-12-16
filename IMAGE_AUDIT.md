# Image Audit

Status: Phase 1 and Phase 2 complete. Phase 3 update completed for the newly added standalone contouring pages on 2026-12-16.

Audit date: 2026-12-16

## Phase 1: app and brand summary

Virtue Aesthetic Clinic is a consultation-led dermatology and aesthetic-care website for prospective patients in Ambattur, Chennai. It explains skin, hair, laser, rejuvenation, and body-contouring services; introduces the clinical team; supports enquiries and bookings; and includes a small admin area for managing services and enquiries.

- Stack: Next.js 16.4 App Router, React 19.3, TypeScript, Tailwind CSS 4 utilities plus project CSS, and Motion.
- Image implementation: almost all content photography uses `next/image` through `src/components/ui/Photo.tsx`. The generated social card uses `ImageResponse` and its required plain `<img>`.
- Audience: local patients researching a clinic, clinician, concern, or treatment before booking.
- Visual style: modern, calm, premium, clinical, and trust-first. Rounded architectural frames, restrained motion, editorial serif headings, and documentary-style clinical photography are the dominant language.
- Fonts: Instrument Serif for display copy and Instrument Sans for body/UI copy, loaded with `next/font`.
- Logo: teal transparent wordmark/monogram in `public/images/logo.png`; white footer variant in `public/images/logo-footer.png`.
- Primary colors: deep ink teal `#173532`, dark teal `#0F2624`, brand teal `#316863`, secondary teal `#24504B`, pale mint `#EEF4F2`, mint border `#DCE9E6`, gold `#D9B98A`, muted text `#4A5F5C`, and white `#FFFFFF`.
- Design read for later generation: premium local healthcare marketing with natural South Indian representation, soft clinic lighting, teal/mint environments, restrained gold details, realistic skin texture, and an informative rather than aspirational-stock tone.

Any approved generated imagery must use that visual language. It must not invent a real clinician, depict an identifiable real patient, imply a treatment result, or use other brands' products/logos.

## Audit totals

| Metric | Result |
|---|---:|
| Image files under `public/` | 127 |
| Total current image weight | 39.77 MiB |
| Files over 300 KB | 14 |
| Weight of files over 300 KB | 28.44 MiB |
| Statically referenced paths that do not exist | 0 |
| Empty `src` values | 0 |
| Placeholder image services/URLs | 0 |
| Exact byte-for-byte duplicate files | 0 |
| Apparently unused image files | 26 (4.67 MiB) |
| CSS `background-image`/`url()` image files | 0 (CSS backgrounds are gradients) |
| Imported SVG files | 0 |

Notes:

- The admin can store image paths in the database. This audit verifies repository references and fallback service data, but it cannot guarantee paths held in a production database that is not part of the repo.
- Several deliberately decorative images correctly use `alt=""`. The admin list thumbnails also use empty alt because the adjacent service title supplies the accessible name.
- Code-native SVG icons in `src/components/ui/Icons.tsx`, `FaqList.tsx`, and `RotatingBadge.tsx` are not file assets. They are present, accessible/decorative as appropriate, and do not create broken file references.
- The Google Maps embeds are external iframes, not image assets. Their URLs are configured centrally and are outside the static-file inventory.

## Action table

| # | Page/Component | File:line | Current image | Problem | Action | Size needed |
|---:|---|---|---|---|---|---|
| 1 | Global header / admin login | `src/components/layout/Header.tsx:48`; `src/app/admin/login/page.tsx:12` | `/images/logo.png` (934×537 PNG, 71.8 KB) | Raster logo is much larger than its rendered size; no scalable source is present. | optimize now; replace with SVG only if the clinic supplies/approves a vector master | SVG preferred; otherwise transparent WebP/PNG around 360×207 plus 2× where needed |
| 2 | Footer / booking modal / admin shell / OG source | `src/components/layout/Footer.tsx:23`; `src/components/booking/BookingModal.tsx:311`; `src/app/admin/(panel)/layout.tsx:20`; `src/app/opengraph-image.tsx:9` | `/images/logo-footer.png` (934×537 PNG, 21.2 KB) | Raster wordmark; appears blank on white viewers because the artwork is white/transparent, but it is valid on dark backgrounds. | optimize now; replace with approved vector master if available | SVG preferred; otherwise transparent asset around 360×207 |
| 3 | Home hero | `src/data/home.ts:164-166`; `src/components/home/Hero.tsx:53-77` | Three 1086×1448 WebPs, 125-150 KB each | Correct format, dimensions, content, eager loading, and art direction. | keep | Current portrait ratio; rendered up to roughly 1086×1448 |
| 4 | Home treatment-category gallery | `src/data/home.ts:61-72`; `src/components/home/CategoryGallery.tsx:42` | Five generated PNGs at 1672×941, 1.87-2.29 MB each | Relevant but severely oversized and PNG is unsuitable for detailed photos. | optimize to WebP and organize; visually retain unless approval requests replacement | 1520×856 WebP; optional 760×428 responsive variant |
| 5 | Home pillars | `src/data/home.ts:78-81`; `src/components/home/Pillars.tsx:31` | Four editorial WebPs, 132-171 KB | Relevant, correctly formatted, adequate resolution and meaningful alt text. | keep | Current 1440×810 or 1440×960 |
| 6 | Home concerns, main panels | `src/data/home.ts:85-90`; `src/components/home/Concerns.tsx:60` | Six WebPs, mostly 1440/1536 wide | Appropriate close-ups/equipment and meaningful alt text; no broken files. | keep | 1440×960 or 1440×810 |
| 7 | Home concern tab thumbnails | `src/components/home/Concerns.tsx:41` | Same full-size concern images rendered at 48 px | Functional, but downloads can be larger than necessary depending on Next optimization/cache behavior. | keep; optionally add small derivatives during organization | 96×72 at 2× |
| 8 | Why Virtue lead image | `src/data/home.ts:167`; `src/components/home/WhyChoose.tsx:42` | `/images/home/editorial/why-virtue.webp` (1440×960, 152.6 KB) | Relevant and correctly sized. | keep | Current 1440×960 |
| 9 | Why Virtue side images | `src/data/home.ts:95-97`; `src/components/home/WhyChoose.tsx:55` | 124×114 WebPs, 2.3-3.7 KB | Very small sources are stretched into tall side-media regions and are likely visibly soft/blurry on retina screens. | replace or regenerate three consistent crops | About 480×640 each, plus 2× if layout remains large |
| 10 | Featured treatments | `src/data/home.ts:114-119`; `src/components/home/FeaturedTreatmentsList.tsx:60` | Six editorial WebPs, 105-147 KB | Relevant, good format/dimensions, meaningful alt text. | keep | Current 1440×810/960 |
| 11 | Treatment option chips | `src/data/home.ts:124-128`; `src/components/home/FeaturedTreatmentsList.tsx:82` | Five 162×114 WebPs | Correct for the small 58×42 display and adequate for 2×. | keep | Current 162×114 |
| 12 | Consultation journey | `src/data/home.ts:132-135`; `src/components/home/Journey.tsx:129,150` | Four 94×82 raster WebP pictograms | Raster pictograms are used as icons and become soft at the 110×72 large treatment. Simple iconography is better as SVG. | replace with a coherent four-icon SVG set | SVG, 120×84 viewBox each |
| 13 | Learn/blog cards | `src/data/home.ts:146-149`; `src/components/home/StoriesAndBlogs.tsx:93` | Four 1440×960 WebPs, 103-161 KB | Relevant, consistent, and correctly sized. | keep | Current 1440×960 |
| 14 | Patient-story visual | `src/data/home.ts:170`; `src/components/home/StoriesAndBlogs.tsx:60` | `/images/home/editorial/patient-experience.webp` | Currently not rendered because patient stories are intentionally unpublished. If enabled, the generic illustrative portrait should not be presented as a real testimonial subject. | keep unused while feature is off; replace with permissioned patient media before publication | 720×480 or approved portrait crop |
| 15 | FAQ decorative visual | `src/data/home.ts:168`; `src/components/home/Faq.tsx:24` | `/images/home/editorial/faq.webp` (1440×810, 134.4 KB) | Large source for a roughly 300 px decorative slot. Alt is correctly empty. | optimize/add smaller derivative | About 600×338 at 2× |
| 16 | Final CTA banner | `src/data/home.ts:169`; `src/components/home/FinalCta.tsx:18` | `/images/home/editorial/booking-banner.webp` (1440×720, 82 KB) | Appropriate, correctly decorative, and not oversized by weight. | keep | Current 1440×720 |
| 17 | Home doctor section | `src/components/home/Doctors.tsx:16-20` | Initials in a gradient frame; no image | A prominent “Meet Our Doctor” section has no professional portrait. Generating the named doctor’s face would be misleading. | replace only with a real, consented headshot supplied by clinic | Portrait WebP 1200×1500, with 600×750 derivative |
| 18 | Doctor profile hero | `src/app/(site)/doctors/dr-akshayaa-jc/page.tsx:120` | “AJ” monogram in portrait frame | Explicit placeholder where a professional headshot is expected. Must not synthesize the likeness of a named clinician. | replace only with the same consented headshot | Portrait WebP 1200×1500 |
| 19 | Treatments overview hero | `src/data/treatments-hub.ts:6`; `src/components/treatments/TreatmentsBento.tsx:14` | `/images/treatments/overview.webp` (1440×810, 136.8 KB) | Correct format, dimensions, alt, and eager loading. | keep | Current 1440×810 |
| 20 | Treatments category cards | `src/data/treatments-hub.ts:94-139`; `src/components/treatments/TreatmentCategories.tsx:95,124` | Five 1440×960 WebPs, 141-175 KB | Relevant and correctly formatted. | keep | Current 1440×960 |
| 21 | Skin hub | `src/data/hubs/skin.ts:20,44-60` | `hero-v2.webp`, 11 service WebPs, assessment WebP | Files exist, remain under 300 KB, and match the clinical content. | keep; organize paths later | Hero roughly 1086×1448; cards 1440×960 |
| 22 | Hair hub | `src/data/hubs/hair.ts:18,45-55` | `hero-v2.webp`, five service WebPs, assessment WebP | Files exist, suitable WebP format, consistent clinical style. | keep; organize paths later | Hero 1774×887; cards 1440×810/960 |
| 23 | Laser hub | `src/data/hubs/laser.ts:18,46-59` | `hero-v2.webp`, eight service WebPs, assessment WebP | Files exist, suitable WebP format, consistent equipment/procedure style. | keep; organize paths later | Hero 1536×1024; cards 1440×960 |
| 24 | Rejuvenation hub | `src/data/hubs/rejuvenation.ts:18,26-67` | `hero-v2.webp`, mosaics, ten service/assessment WebPs | Referenced files exist and suit the content. The portrait hero uses a 3:4 source in varying fill crops, so final crop review is needed at both breakpoints. | keep; verify crop during Phase 6 | Hero 1086×1448; cards 1440×810/960 |
| 25 | Standalone contouring pages | `src/data/body-contouring.ts:11`; `src/data/lipolysis.ts:10`; `src/data/double-chin.ts:9`; `src/components/hub/ServiceDetailSections.tsx:280` | `/images/generated/body-contouring.png` (1672×941, 2.17 MB) reused for three related pages | Relevant but oversized PNG and repeated across distinct page intents. Reuse is not a byte duplicate, but weakens page specificity. | optimize shared image; generate distinct approved visuals only if desired | 1600×900 WebP per unique page |
| 26 | Legacy featured-treatment rotation | `src/components/home/FeaturedTreatments.tsx:7-17` | 11-item list including 2.0-2.4 MB PNGs | Component is not imported by the current home page, so these references keep legacy files looking “used” despite no live render. | move legacy-only files after confirming component remains retired | Thumbnail target 800×450 WebP if component is restored |
| 27 | Contact directions | `src/components/contact/Directions.tsx:31` | Gradient box labeled “Clinic exterior photograph” | Broken visual promise: accessible label says an exterior photo exists, but the UI is only a gradient placeholder. | replace with a real clinic exterior photo supplied by clinic; do not generate a fictional storefront | Landscape WebP 1200×800 |
| 28 | 404 page | `src/app/not-found.tsx:37` | Reused home hero portrait inside the zero | Intentional decorative reuse, correctly empty alt and eager loaded. It is relevant enough and avoids a one-off asset. | keep | Current source; rendered around 210 px |
| 29 | Admin service thumbnails | `src/app/admin/(panel)/services/page.tsx:71`; `src/components/admin/ServiceForm.tsx:59` | Database-defined image paths | Repo cannot validate production DB paths. Empty alt in the list is acceptable; “Preview” is meaningful in the form. | keep code; validate/migrate DB values when paths change | 144×96 list display; source varies |
| 30 | Open Graph social card | `src/app/opengraph-image.tsx:1-70`; `src/lib/seo.ts:159` | Dynamic 1200×630 `ImageResponse` using footer logo | Correct dimensions and metadata wiring. It is brand-consistent but typography-only; a photo-backed option could improve specificity if approved. | keep, or replace design after approval; no missing file | 1200×630 |
| 31 | Browser/app icon, 32×32 | `src/app/icon.tsx:1-28`; `src/app/manifest.ts:15` | Dynamic teal/gold “V” PNG | Exists via Next metadata route; monogram is generic text rather than the actual logo mark. | replace with simplified approved logo mark | 32×32 PNG and favicon.ico with 16/32 layers |
| 32 | Apple touch icon | `src/app/apple-icon.tsx:1-27`; `src/app/manifest.ts:16` | Dynamic teal/gold “V” at 180×180 | Correct size, but same generic monogram issue. | replace with simplified approved logo mark | 180×180 PNG |
| 33 | PWA manifest icons | `src/app/manifest.ts:12-18` | Only 32×32 and 180×180 entries | Required 192×192 and 512×512 install icons are missing; no maskable icon is declared. | generate/export from approved logo mark | 192×192 and 512×512 PNG; maskable variant recommended |
| 34 | Favicon file set | `src/app/icon.tsx`; no `src/app/favicon.ico` or `public/favicon.ico` | Dynamic icon route only | Works in modern Next metadata, but the requested conventional `.ico` fallback and 16×16 size are absent. | generate/export from approved logo mark | favicon.ico containing 16×16 and 32×32 |
| 35 | Structured-data clinic image | `src/lib/seo.ts:81-82` | Logo plus `/images/generated/treatments-consultation.png` (1672×941, 1.87 MB) | Valid path and relevant, but oversized PNG. | optimize to WebP and update structured data path | About 1600×900 WebP |
| 36 | Sitemap image entries | `src/app/sitemap.ts:19-21,49` | Generated PNG category images | Valid paths but oversized. Paths must be updated together with image optimization. | optimize and update references | Match optimized category assets |

## Oversized files over 300 KB

All 14 are PNG photographs and should be converted to WebP after approval. No current WebP exceeds 300 KB.

| File | Dimensions | Current size | Current use | Recommended action |
|---|---:|---:|---|---|
| `/concerns/04-skin-ageing-and-rejuvenation.png` | 1536×1024 | 2.23 MiB | Legacy inactive component only | Move to `_to_delete/` if legacy component remains retired; otherwise convert |
| `/hero/03-right-hair-portrait.png` | 1672×941 | 1.93 MiB | Legacy inactive component only | Move to `_to_delete/` if legacy component remains retired; otherwise convert |
| `/images/generated/body-contouring.png` | 1672×941 | 2.12 MiB | Live category and contouring pages | Convert to WebP |
| `/images/generated/hair-scalp.png` | 1672×941 | 1.91 MiB | Live category gallery and legacy list | Convert to WebP |
| `/images/generated/laser-treatment.png` | 1672×941 | 1.83 MiB | Live category gallery | Convert to WebP |
| `/images/generated/skin-dermatology.png` | 1672×941 | 2.24 MiB | Live category gallery and sitemap | Convert to WebP |
| `/images/generated/skin-rejuvenation.png` | 1672×941 | 2.04 MiB | Live category gallery and fallback hero | Convert to WebP |
| `/images/generated/treatments-consultation.png` | 1672×941 | 1.82 MiB | Structured data and sitemap | Convert to WebP |
| `/treatment-thumbnails/01-skin-treatment.png` | 1672×941 | 2.10 MiB | Legacy inactive component only | Move to `_to_delete/` if retired; otherwise convert |
| `/treatment-thumbnails/02-pigmentation-treatment.png` | 1536×1024 | 2.12 MiB | Legacy inactive component only | Move to `_to_delete/` if retired; otherwise convert |
| `/treatment-thumbnails/03-hair-loss-treatment.png` | 1536×1024 | 2.27 MiB | Legacy inactive component only | Move to `_to_delete/` if retired; otherwise convert |
| `/treatment-thumbnails/04-laser-hair-reduction.png` | 1536×1024 | 2.32 MiB | Legacy inactive component only | Move to `_to_delete/` if retired; otherwise convert |
| `/treatment-thumbnails/05-co2-laser-treatment.png` | 1440×960 | 1.65 MiB | Unused | Move to `_to_delete/` |
| `/treatment-thumbnails/06-hair-transplant.png` | 1440×960 | 1.87 MiB | Unused | Move to `_to_delete/` |

## Unused files

These files are present under `public/` but have no literal reference in application source, metadata, CSS, or fallback data. After approval, they should be moved without deletion to `public/_to_delete/`, preserving enough of the original path to avoid name collisions.

| # | Unused file | Size | Proposed action |
|---:|---|---:|---|
| 1 | `/images/home/02-treatment-categories/body-face-contouring.webp` | 21.7 KB | move |
| 2 | `/images/home/02-treatment-categories/dermatology-consultation.webp` | 36.0 KB | move |
| 3 | `/images/home/02-treatment-categories/hair-scalp.webp` | 36.1 KB | move |
| 4 | `/images/home/02-treatment-categories/laser-energy.webp` | 20.8 KB | move |
| 5 | `/images/home/02-treatment-categories/skin-dermatology.webp` | 33.8 KB | move |
| 6 | `/images/home/02-treatment-categories/skin-rejuvenation.webp` | 28.7 KB | move |
| 7 | `/images/home/03-concerns/acne-scars.webp` | 4.5 KB | move |
| 8 | `/images/home/03-concerns/fine-lines.webp` | 5.3 KB | move |
| 9 | `/images/home/03-concerns/open-pores.webp` | 5.7 KB | move |
| 10 | `/images/home/04-care-process/aftercare.webp` | 5.5 KB | move |
| 11 | `/images/home/04-care-process/consultation.webp` | 6.6 KB | move |
| 12 | `/images/home/04-care-process/skin-analysis.webp` | 5.4 KB | move |
| 13 | `/images/home/04-care-process/treatment-plan.webp` | 3.0 KB | move |
| 14 | `/images/home/05-why-virtue/holistic-care.webp` | 2.3 KB | move |
| 15 | `/images/home/06-treatment-options/led-therapy.webp` | 4.0 KB | move |
| 16 | `/images/home/08-patient-experience/illustrative-portrait.webp` | 4.4 KB | move |
| 17 | `/images/home/09-faq/faq-visual.webp` | 4.3 KB | move |
| 18 | `/images/home/10-cta/skin-profile.webp` | 5.1 KB | move |
| 19 | `/images/hubs/hair/hero.webp` | 104.9 KB | move; superseded by `hero-v2.webp` |
| 20 | `/images/hubs/laser/hero.webp` | 143.7 KB | move; superseded by `hero-v2.webp` |
| 21 | `/images/hubs/rejuvenation/facial-mesotherapy.webp` | 146.8 KB | move unless a planned service will use it |
| 22 | `/images/hubs/rejuvenation/hero.webp` | 157.3 KB | move; superseded by `hero-v2.webp` |
| 23 | `/images/hubs/rejuvenation/skin-exfoliation-extraction.webp` | 131.1 KB | move unless a planned service will use it |
| 24 | `/images/hubs/skin/hero.webp` | 256.6 KB | move; superseded by `hero-v2.webp` |
| 25 | `/treatment-thumbnails/05-co2-laser-treatment.png` | 1.65 MiB | move |
| 26 | `/treatment-thumbnails/06-hair-transplant.png` | 1.87 MiB | move |

Additional legacy candidates are referenced only by the unimported `src/components/home/FeaturedTreatments.tsx`, not by a live route: `/treatment-thumbnails/01-skin-treatment.png`, `/treatment-thumbnails/02-pigmentation-treatment.png`, `/treatment-thumbnails/03-hair-loss-treatment.png`, `/treatment-thumbnails/04-laser-hair-reduction.png`, `/concerns/04-skin-ageing-and-rejuvenation.png`, and `/hero/03-right-hair-portrait.png`. Approval should confirm whether this retired component is intentionally retained before those six assets are moved.

## Broken paths, duplicates, placeholders, and accessibility

- Broken static paths: none.
- Exact duplicate image files: none by SHA-256 hash.
- Placeholder services: none (`via.placeholder`, Unsplash, Picsum, and Lorem image URLs all absent).
- Empty/broken `src`: none.
- Missing alt text: none on rendered raster assets. Empty alt values are used for decorative or redundant imagery.
- Misleading non-image placeholders:
  - Contact clinic exterior at `src/components/contact/Directions.tsx:31`.
  - Named doctor portrait on the home page at `src/components/home/Doctors.tsx:16`.
  - Named doctor portrait on the profile page at `src/app/(site)/doctors/dr-akshayaa-jc/page.tsx:120`.
- `ImageResponse` plain `<img>`: acceptable and required for the generated OG card; the empty alt is appropriate inside the rasterized social image.

## Places that need an image or supplied real photography

1. Doctor home section and doctor profile: one consented professional headshot of Dr. Akshayaa J. C. This should come from the clinic, not image generation.
2. Contact directions: one real exterior/entrance photograph so patients can recognize the location. This should come from the clinic, not image generation.
3. Manifest/browser icon set: exports based on an approved simplified brand mark. If no vector/master logo exists, approval is needed to derive a clean mark from the current raster logo.
4. Why Virtue side visuals: three higher-resolution, consistent brand visuals can be generated or replaced because the existing tiny files are likely blurry.
5. Consultation journey icons: four deterministic SVG illustrations should replace the raster pictograms.

No additional hero, 404, auth, onboarding, avatar, or empty-state illustration is required at present:

- The home and treatment routes already have hero imagery.
- The 404 page has a branded photographic composition.
- Admin authentication correctly uses the brand logo rather than decorative photography.
- There is no public user avatar or onboarding flow.
- Search empty state is action-oriented text and does not need an illustration in this restrained clinical design.

## Proposed organization after approval

The requested structure can be adopted without changing route architecture:

```text
public/
  images/
    brand/
      logo.png (or approved SVG)
      logo-light.png (or approved SVG)
      logo-icon.svg
    icons/
      journey-*.svg
    hero/
      home-*.webp
      treatments-*.webp
    illustrations/
      (only if an approved non-photographic asset is added)
    features/
      home/
      treatments/
      hubs/
    avatars/
      (not needed unless a real default-avatar use appears)
    backgrounds/
      (not needed; current backgrounds are efficient CSS gradients)
    og/
      virtue-clinic-og-1200x630.png (only if changing from dynamic OG)
  favicon.ico
  apple-touch-icon.png
  icon-192x192.png
  icon-512x512.png
  _to_delete/
    ...preserved unused/legacy files
```

Existing, descriptive WebP filenames can mostly remain. Organization will use lowercase kebab-case and dimensions only where variants would otherwise be ambiguous.

## Approval choices for Phase 3 onward

Please approve or adjust these decisions before work continues:

1. Optimize the eight live oversized generated PNGs to WebP and update every reference.
2. Move the 26 confirmed-unused files to `public/_to_delete/` without deleting them.
3. Confirm whether `src/components/home/FeaturedTreatments.tsx` is retired; if yes, also move its six legacy-only PNG assets.
4. Replace the three blurry Why Virtue side images with newly generated brand-consistent visuals.
5. Replace the four journey raster pictograms with a cohesive SVG set.
6. Create the full favicon/manifest icon set from the current “V” mark, or provide an official vector/logo master first.
7. Keep the current dynamic OG design, or approve a redesigned photographic OG card.
8. Supply a consented doctor headshot and real clinic exterior photo. These will not be synthesized.

## Phase 3 update: newly added pages

The repository was rescanned after the Body Contouring, Lipolysis Treatment, Double Chin Reduction, doctor-profile, and expanded service-detail pages were added. All hub service-detail routes inherit an existing service-specific WebP from their hub data. The three standalone contouring routes were the exception: all three reused the same generic 2.17 MiB PNG.

Three page-specific images were generated with the built-in image-generation tool, visually reviewed, resized to 1600×900, converted to WebP at quality 82, and connected through the existing `next/image` hero component.

| Generated image | Dimensions | Size | Used by | Alt text |
|---|---:|---:|---|---|
| `/images/features/body-contouring/body-contouring-consultation.webp` | 1600×900 | 62.7 KB | `/treatments/body-contouring` | Clinician assessing the abdomen during a non-surgical body contouring consultation |
| `/images/features/body-contouring/lipolysis-consultation.webp` | 1600×900 | 68.9 KB | `/treatments/lipolysis-treatment` | Doctor preparing a treatment-area diagram for a lipolysis consultation |
| `/images/features/body-contouring/double-chin-assessment.webp` | 1600×900 | 70.1 KB | `/treatments/double-chin-reduction` | Clinician assessing the area beneath a patient's chin during a consultation |

The original `/images/generated/body-contouring.png` remains in place because it is still used by the home treatment-category gallery, sitemap/structured image flows, and related-service fallback. No file was deleted or moved in this update.

Still awaiting real, supplied photography:

- Dr. Akshayaa J. C. professional headshot for the home and doctor profile pages.
- Virtue Aesthetic Clinic exterior/entrance photo for the contact page.

These two assets were not synthesized because doing so would falsely depict a named clinician or a real-world location.

## Phase 7 final report — completed 2026-12-17

Phases 3–6 are complete for the approved scope. All active image references now resolve, the production build passes, and the full public-site responsive sweep is clean.

### Generated and newly exported assets

| Asset group | Output | Dimensions / format | Used by |
|---|---|---|---|
| Why Virtue — evidence-led assessment | `/images/features/why-virtue/evidence-led-assessment.webp`, `evidence-led-assessment@2x.webp` | 480×640 and 960×1280 WebP | Home Why Virtue card 02 |
| Why Virtue — personalised planning | `/images/features/why-virtue/personalized-planning.webp`, `personalized-planning@2x.webp` | 480×640 and 960×1280 WebP | Home Why Virtue card 03 |
| Why Virtue — attentive aftercare | `/images/features/why-virtue/attentive-aftercare.webp`, `attentive-aftercare@2x.webp` | 480×640 and 960×1280 WebP | Home Why Virtue card 04 |
| Consultation journey | `/images/icons/journey-share-concern.svg`, `journey-consultation.svg`, `journey-understand-options.svg`, `journey-next-step.svg` | 120×84 SVG viewBox | Four home journey steps; decorative wrappers remain `aria-hidden` |
| Brand monogram | `/images/brand/logo-icon.svg` | scalable SVG traced from the supplied raster logo | Source for the browser/PWA icon pipeline |
| Browser/PWA icons | `/favicon.ico`, `/apple-touch-icon.png`, `/icon-192x192.png`, `/icon-512x512.png`, `/icon-maskable-512x512.png` | ICO 16+32; PNG 180, 192 and 512 | Root metadata and `manifest.webmanifest` |

The three Why Virtue generation sources are preserved under `public/_to_delete/image-generation-sources/why-virtue/`. The final prompt set used the built-in image-generation workflow and the approved teal/mint/gold clinical brief, with no faces, logos, treatment results or branded products.

### Converted and optimized

The earlier audit called this set “eight live oversized generated PNGs,” but the verified directory contained six files under `/images/generated/`. All six were converted; each now has a 1600×900-or-smaller WebP and an 800×450 card derivative:

- `body-contouring`
- `hair-scalp`
- `laser-treatment`
- `skin-dermatology`
- `skin-rejuvenation`
- `treatments-consultation`

The outputs are under `/images/features/categories/`. The twelve WebPs total approximately 658 KB, compared with approximately 12.1 MiB for the six source PNGs. Page cards use the 800×450 variants; structured data and sitemap entries use the full variants. The body-contouring sitemap entry uses its more specific consultation image.

`logo.png` and `logo-footer.png` were resized to 720 px wide, metadata-stripped and compressed as `/images/brand/logo.png` (26.0 KB) and `/images/brand/logo-light.png` (14.7 KB). Header, admin login, Footer, BookingModal, admin shell, structured data and the dynamic OG image now use the brand paths.

The existing concern tab and FAQ images were retained. Their `next/image` sizing remains constrained to their actual small render widths (`48px` and `300px`), allowing Next to serve appropriately sized derivatives without duplicate source files.

### Moved without deletion

- All 26 confirmed-unused assets were moved to `public/_to_delete/` with their original relative paths.
- The six oversized `/images/generated/*.png` source files were moved after conversion.
- The six compatibility-only legacy PNGs formerly listed by `FeaturedTreatments.tsx` were moved. The component itself was **not** moved because verification found it is actively imported and rendered by the homepage. It now reads the migration map and replaces legacy database paths before rendering.
- Superseded logo, Why Virtue and journey raster files were moved.
- The two dynamic generic-text icon routes were moved to `public/_to_delete/src/app/`; static traced-monogram icons now supply metadata and the manifest.
- Nothing was deleted. There are 51 archived image/source files totalling 35.58 MiB.

### Database path migration handoff

- Mapping: `scripts/image-path-map.json`
- Migration: `scripts/migrate-service-image-paths.mts`
- Asset build pipeline: `scripts/build-image-assets.mjs`
- Static-path verifier: `scripts/verify-image-paths.mjs`

The migration was **not run**. It is dry-run by default and only updates the `services.image_url` column when explicitly invoked with `--apply`. The live homepage also uses the same mapping as a compatibility layer until the database migration is applied.

### Other requested fixes

- Contact directions now uses a neutral decorative Ambattur/Chennai panel and no longer claims that a clinic exterior photograph is present.
- Dr. Akshayaa’s monogram remains. The future portrait path is controlled by the single `DR_AKSHAYAA_PORTRAIT` value in `src/data/doctor-akshayaa.ts`.
- The Rejuvenation hub hero focal point was adjusted to `center 28%`. Visual inspection at 375 px and 1440 px confirms that the subjects remain intact.
- The current dynamic Open Graph image was retained.

### Active image weight

| Measurement | Before | After |
|---|---:|---:|
| Active image payload under `public/` | 39.77 MiB | 11.25 MiB |
| Reduction | — | 28.52 MiB (71.7%) |
| Archived recoverable image/source payload | — | 35.58 MiB |

The after figure excludes `public/_to_delete/`. The repository remains larger because archived originals and three reproducible generation sources are intentionally retained.

### New active image tree

```text
public/
  images/
    brand/
      logo.png
      logo-light.png
      logo-icon.svg
    features/
      body-contouring/
      categories/              # full and 800×450 WebPs
      why-virtue/              # 1× and 2× WebPs
    home/                      # retained editorial/home photography
    hubs/                      # retained service-specific photography
    icons/                     # four journey SVGs
    treatments/                # retained treatments overview
  favicon.ico
  apple-touch-icon.png
  icon-192x192.png
  icon-512x512.png
  icon-maskable-512x512.png
  _to_delete/                  # all archived originals, preserving paths
```

### Phase 6 verification

- `npm run build`: passed; all 72 generated App Router entries completed.
- Static path verifier: 151 source files checked; zero missing literal image paths.
- Legacy path grep in `src/`: zero matches. Historical paths remain only in `scripts/image-path-map.json`, as required for migration.
- Browser sweep: 54 public pages × mobile 375 px, tablet 768 px and desktop 1440 px = 162 checks.
- Results: zero broken images, missing alt attributes, image/network failures, console errors or warnings, horizontal overflow, and heading/button text overflow.
- Full-page screenshots: `test-reports/screenshots/`; machine-readable results: `test-reports/ui-results.json`.

### TODO — clinic-supplied real photography

1. Supply the consented Dr. Akshayaa J. C. portrait at `/images/brand/doctors/dr-akshayaa-jc.webp` (1200×1500). Then set `DR_AKSHAYAA_PORTRAIT` to that path.
2. Supply a real Virtue Aesthetic Clinic exterior/entrance photograph, ideally 1200×800 WebP, for the Contact directions panel.

Neither image was synthesized.

