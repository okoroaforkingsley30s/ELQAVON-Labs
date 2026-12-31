# ELQAVON Global Design System

## Visual foundation

The supplied ELQAVON homepage flyer is the visual source: deep navy, warm ivory paper, restrained orange accents, rounded and curved boundaries, print-like grain, and the existing ELQAVON wordmark and slogan. Shared tokens live in `src/index.css` under `:root`; the colors mirrored in `src/config/brand.js` are used by components that need brand values in JavaScript.

| Token | Value | Use |
| --- | --- | --- |
| `--elq-navy` | `#081c37` | Dark brand surfaces, admin and footer |
| `--elq-ink` | `#102743` | Main text on paper |
| `--elq-orange` | `#ed8513` | Interactive accent |
| `--elq-orange-deep` | `#c94f06` | High contrast accent and links |
| `--elq-paper` | `#f1ede3` | Main warm surface |
| `--elq-ivory` | `#f8f5ec` | Cards and raised paper surfaces |
| `--elq-rule` | `#d6cbbb` | Borders and dividers |
| `--elq-grain` | `/assets/brand/paper-grain.svg` | Shared seamless print grain |

## Shared surface and component classes

- `.elqavon-content-main`: warm textured public page canvas; public content sections receive the same grain.
- `.elqavon-site-nav`, `.elqavon-brand-lockup`, `.elqavon-site-footer`: shared navigation, logo panel, and footer surfaces.
- `.page-hero`: navy photographic hero, orange accents, and the grain layer.
- `.premium-card`, `.glass`: existing reusable card utilities with ELQAVON paper styling on public routes.
- `.elqavon-product-page`, `.elqavon-product-hero`, `.elqavon-product-section`, `.elqavon-product-art`: reusable product catalogue presentation. Illustrative art is labelled as concept art.
- `.elqavon-auth-surface`, `.elqavon-auth-card`, `.elqavon-auth-icon`: shared authentication treatment.
- `.elqavon-admin-surface`: textured navy shell while retaining current administrator controls and page density.
- `:focus-visible`, hover and active states use orange focus indication and restrained motion. The global reduced-motion media query suppresses transitions and animation.

## Grain texture

`public/assets/brand/paper-grain.svg` is a 512 by 512 seamless SVG filter texture using stitched fractal noise, three octaves, and monochrome contrast. The previous CSS referenced this same path but the file was absent, so browsers received a 404 and rendered no texture. After visual feedback that the first restored texture was too strong, its alpha is now capped at 3%, and the compounded full-screen showroom overlay has been removed. The subtle texture remains as a background layer on public sections and cards, page heroes, navigation, footer, authentication, administration, and product pages. Product artwork sits above its surface texture. It is static and has no script or runtime image-generation cost.

## Motion

The home hero uses CSS-only slow background drift, restrained architectural image drift, and two low-opacity reflection sweeps. The headline reveals in three short stages; product cards enter with a 55 ms stagger; product imagery scales slightly on hover/focus; card borders and Explore Solution affordances respond to pointer and keyboard focus; desktop industry icons highlight sequentially; navigation links respond to hover/focus; the footer partner button gets an infrequent light sweep. React motion and CSS motion both respect `prefers-reduced-motion`. There are no particles or layout-affecting loops. The production CSS qualification checks that the keyframes and reduced-motion rules remain in the bundle; browser execution still requires visual qualification.

## Route inventory

### Public routes

- `/` — Interactive corporate showroom.
- `/about` — Company.
- `/services` — Capabilities.
- `/portfolio` — Solutions and portfolio.
- `/blog` — Insights.
- `/contact` — Contact.
- `/careers` — Careers.
- `/products/elqavon-vpn`
- `/products/elqavon-ai`
- `/products/mbi-elqavon-pos`
- `/products/elqavon-rms`
- `/products/elqavon-erp`
- `/products/elqavon-crm`
- `/products/elqavon-hsm`
- `/products/elqavon-atm-suite`
- `/products/elqavon-card-issuance`
- `/products/access-security-solutions`
- `/products/active`
- `/products/custom-solutions`

### Authentication routes

`/login`, `/register`, `/forgot-password`, `/reset-password` use the shared branded auth shell.

### Protected administrator routes

`/admin`, `/admin/projects`, `/admin/partners`, `/admin/certificates`, `/admin/services`, `/admin/blog`, `/admin/team`, `/admin/contacts`, `/admin/testimonials`, `/admin/careers` remain protected and use the shared navy grain surface. Legacy admin aliases redirect to these routes.

## Content constraints

Product cards and detail routes use concept artwork as illustrative art only. Availability, specifications, integrations, approved screenshots, catalogues, and datasheets remain unclaimed unless present in approved data. Product SEO remains `noindex` pending content approval. Existing content and route handling remain the source of truth for each page.
