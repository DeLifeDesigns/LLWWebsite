# Design System — Lifeline Wellness
> Cloned structure from upgradelabs.com, rebranded for Lifeline Wellness

---

## Brand Assets

| Asset | File | Notes |
|---|---|---|
| Logo (dark bg, full) | `images/1.jpg` / `images/2.jpg` | 3D metallic on charcoal — primary logo |
| Logo (compact) | `images/3.jpg` | Smaller variant |
| Logo (dark, medium) | `images/4.webp` | Use for nav / favicon contexts |
| Logo (dark, wide) | `images/5.webp` | Hero / banner placement |

**Logo max-width in nav:** `224px` (mirror Upgrade Labs `.logo-wrapper img`)

---

## Color Palette

Replace Upgrade Labs tokens with Lifeline Wellness equivalents:

```css
:root {
  /* === Lifeline Wellness Brand Colors === */
  --primary:        #00C8E0;   /* Cyan / teal — dominant brand color */
  --primary-dark:   #008FB5;   /* Darker cyan for hover states */
  --secondary:      #7B5CF0;   /* Purple accent (from logo orb) */
  --secondary-dark: #5A3FBF;   /* Deeper purple */
  --accent:         #C0C0C0;   /* Silver metallic (logo text/body) */
  --dark-bg:        #1A1A2E;   /* Near-black charcoal (logo background) */
  --dark-bg-2:      #0D0D1A;   /* Deepest background */
  --navy:           #0D0231;   /* Deep navy (mirrors Upgrade Labs --navyblue) */
  --white:          #ffffff;
  --black:          #000000;
  --text-primary:   #101825;
  --text-muted:     rgba(255, 255, 255, 0.75);

  /* === Button Colors === */
  --btn-primary:    #00C8E0;   /* Cyan CTA (replaces orange #FFA400) */
  --btn-primary-hover: #7B5CF0; /* Purple on hover (replaces purple #4B36C1) */
  --btn-secondary:  #0D0231;   /* Dark navy */

  /* === Background Sections === */
  --section-dark:   #0D0231;   /* Deep navy sections */
  --section-mid:    #150E34;   /* Mid-dark sections (footer newsletter) */
  --header-bg:      #0D0231;   /* Nav pill background */
}
```

### Upgrade Labs → Lifeline Wellness Color Map

| Upgrade Labs Token | Upgrade Labs Value | Lifeline Wellness Replacement |
|---|---|---|
| `--blue` | `#201751` | `#0D0231` (navy) |
| `--navyblue` | `#0D0231` | `#0D0231` (keep) |
| `--orange` (CTA) | `#FFA400` | `#00C8E0` (cyan) |
| `--purple` (hover) | `#4B36C1` | `#7B5CF0` (brand purple) |
| `--btn-primary` | `#3342E2` | `#00C8E0` (cyan) |
| `--btn-secondary` | `#131731` | `#0D0231` (navy) |
| `--darkgrey` | `#364153` | `#364153` (keep) |
| `--textColor` | `#101825` | `#101825` (keep) |

---

## Typography

### Fonts Used by Upgrade Labs (to replace or keep)

| Font | Weights | Usage | Recommendation |
|---|---|---|---|
| **TASA Explorer** | Regular (400), Medium (500), SemiBold (600), Bold (700), ExtraBold | Headings, display text, testimonials | **Replace** — use a similar geometric sans (see below) |
| **Montserrat** | Thin (100), Regular (400), Medium (500) | Body, secondary text | **Keep** — available on Google Fonts |
| FontAwesome 4.7 | n/a | Icons | Keep or upgrade to FA6 |

### Recommended Lifeline Wellness Font Stack

```css
/* Headings — geometric, modern, premium feel */
--font-display: 'Outfit', 'Exo 2', 'TASA Explorer', sans-serif;

/* Body — clean, readable */
--font-body: 'Montserrat', system-ui, -apple-system, sans-serif;

/* Monospace (forms, data) */
--font-mono: 'JetBrains Mono', monospace;
```

**Google Fonts import:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Montserrat:wght@100;400;500;600;700&display=swap" rel="stylesheet">
```

### Type Scale

```css
/* Mirrors Upgrade Labs scale */
--text-xs:   13px;
--text-sm:   15px;
--text-base: 16px;
--text-md:   20px;
--text-lg:   24px;
--text-xl:   32px;   /* .medium / tab headings */
--text-2xl:  36px;
--text-3xl:  42px;
--text-hero: clamp(42px, 6vw, 72px);
```

---

## Layout & Structure

### Header / Nav
```css
/* Floating pill nav — fixed at top */
.main-header {
  position: fixed;
  top: 20px;
  width: 100%;
  z-index: 11;
  transition: 0.3s ease-in-out;
}

.header-full {
  background: var(--navy);        /* #0D0231 */
  border-radius: 50px;            /* pill shape */
  padding: 11px 16px;
}

/* Scroll-shrink state */
.small-header .header-full {
  backdrop-filter: blur(3px);
  top: 10px;
}
```

### Hero Section
- Full viewport height (`100vh`)
- Background image with dark overlay
- Headline: `TASA Explorer` / `Outfit` bold, large
- Accent word in brand color (cyan, replace Upgrade Labs orange)
- CTA button: pill-shaped (`border-radius: 100px`), cyan bg, navy text

### CTA Buttons
```css
.btn-primary {
  border-radius: 100px;
  background: var(--btn-primary);        /* cyan */
  padding: 8px 16px;
  border: 1px solid var(--btn-primary);
  transition: 0.3s ease-in-out;
  color: var(--navy) !important;         /* dark text on cyan */
}

.btn-primary:hover {
  border-color: var(--btn-primary-hover);
  background-color: var(--btn-primary-hover) !important;  /* purple */
  color: var(--white) !important;
}
```

### Footer
```css
.footer-navigation {
  background: var(--navy);     /* --blue in original */
  padding: 48px 0 15px;
  color: rgba(255, 255, 255, 0.75);
}

.footer-newsletter {
  background: #150E34;         /* slightly lighter than nav */
  padding: 40px 0;
}

/* Footer grid: 5 columns */
.footer-menu-wrap {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

/* Footer link hover → cyan */
.footer-nav ul li a:hover {
  color: var(--primary);       /* cyan replaces orange */
}
```

---

## Third-Party Libraries (from Upgrade Labs)

| Library | Version | Purpose | CDN / Source |
|---|---|---|---|
| Bootstrap | 5.x | Grid, utilities | `premium-virtualwindow-custom-blocks-nl/assets/css/bootstrap.min.css` |
| AOS | 1.0 | Scroll animations | `aos.css` (local) |
| Splide | 1.2.1 | Carousels/sliders | `splide.min.css` |
| Owl Carousel | — | Testimonial carousel | `owl.carousel.min.css` |
| Select2 | 4.1.0-rc.0 | Styled dropdowns | `cdn.jsdelivr.net/npm/select2@4.1.0-rc.0` |
| jQuery Timepicker | 1.3.5 | Time inputs | `cdnjs.cloudflare.com/ajax/libs/timepicker/1.3.5` |
| Font Awesome | 4.7.0 | Icons | Local woff2 files |

---

## Sections / Components to Build

Based on the upgradelabs.com homepage, replicate these sections with Lifeline Wellness branding:

1. **Floating pill nav** — logo left, links center, CTA button + login right
2. **Full-height hero** — headline with accent word, sub-copy, quiz/CTA button, background photo
3. **Services/offerings grid** — card grid with icons, short descriptions
4. **Social proof / testimonials** — Splide carousel, 4-line clamp, author at bottom
5. **Science/features section** — alternating media + text blocks
6. **Locations section** — if multi-location; otherwise replace with booking section
7. **Footer newsletter** — email signup row, dark background
8. **Footer nav** — 5-column grid, logo, social icons, copyright

---

## Key UX Patterns

- **Scroll-shrink header:** add `.small-header` class to `<header>` on scroll via JS
- **Hover dropdown menus:** `position: absolute`, shown on `:hover` / `:focus-within`
- **Login dropdown:** toggle `.active` class on click
- **AOS animations:** `data-aos="fade-up"` on section cards
- **CTA accent word:** wrap in `<span>` inside `<h1>` → styled with brand color

---

## Notes for Implementation

- The original site is a custom WordPress theme (`upgrade-labs`). For our Next.js build, extract the HTML/CSS patterns only — not the WP PHP.
- The theme's main stylesheets are `theme-style.css` and `responsive.css` — inspect these for breakpoints and mobile overrides.
- Replace all `--orange` references with `--primary` (cyan).
- Replace all `--blue` / `--navyblue` background references with `--navy` (#0D0231) or `--dark-bg` (#1A1A2E).
- Logo placement: use the dark-background variants (images 1–2 for hero/footer, image 4–5 for nav at smaller sizes).
