# ELQAVON-WEB-01 Visual and Product Asset Register

The reference flyer supplies the authoritative layout and short-form product descriptions. Its product and building imagery is treated as illustrative; it is not proof of an actual company facility, deployed equipment or completed product screen.

## Reference artwork

| Asset | Status | Notes |
|---|---|---|
| `design-reference/ELQAVON-Homepage-Reference.jpg` | Available | User-provided flyer. The bytes are WebP despite the `.jpg` filename. The source is kept outside `public` so it cannot be copied into production output. Three identical copies were consolidated; the source is preserved here. |

## Existing brand assets

| Asset | Status | Notes |
|---|---|---|
| `public/assets/brand/elqavon-logo-full.webp` and `.png` | Available | Existing ELQAVON wordmark; preserve as the official logo. |
| `public/assets/brand/elqavon-symbol.png` | Available | Existing brand symbol. |
| `public/assets/media/elqavon-hero.webp` | Available | Abstract navy architectural illustration; not verified as an ELQAVON facility. |
| `public/assets/media/elqavon-systems.webp` | Available | Abstract digital systems illustration; not a verified product screenshot. |
| `public/assets/media/elqavon-innovation.webp` | Available | Abstract technology illustration; not a verified product photograph. |
| `public/assets/media/elqavon-motion.*` | Available | Existing motion artwork; not product-specific. |

The reference contained no standalone grain file. Catalogue PDFs, technical datasheets and approved detailed specification sheets were not found. The flyer itself contains the textured paper, building illustration and twelve product-themed visuals; those visuals may only be presented as illustrations.

## New local showroom artwork

| Asset | Status | Notes |
|---|---|---|
| `public/assets/brand/paper-grain.svg` | Added | Repeatable SVG noise tile used as a low-opacity printed-paper texture. |
| `public/assets/media/showroom-building-illustration-branded.jpg` | Added | Generated illustrative evening architecture with ELQAVON-style illuminated signage. Not a verified ELQAVON facility. |
| `public/assets/media/product-*.jpg` | Added | Twelve individual square product concept images displayed with `object-fit: contain`; not verified product photography or UI. |
| `design-reference/generated-product-sprites/` | Local intermediate | Two source concept sprites remain in the recovered worktree but are not used by the site and are excluded from the release commit. |
| `design-reference/generated-building-illustration.jpg` | Local intermediate | The earlier unbranded source remains in the recovered worktree but is not used by the site and is excluded from the release commit. |

## Flyer-provided product copy

- **ELQAVON VPN:** Secure, private and reliable access for individuals and businesses.
- **ELQAVON AI:** AI detection and verification tools to identify AI-generated content and more.
- **MB&I — ELQAVON POS:** Complete business management covering sales, inventory, customers and more.
- **ELQAVON RMS:** Remote monitoring and control for generators, server rooms and critical infrastructure.
- **ELQAVON ERP:** Enterprise resource planning to streamline operations, finance, procurement and resources.
- **ELQAVON CRM:** Customer relationship management to build stronger customer engagement and loyalty.
- **ELQAVON HSM:** Hardware security module for secure key management and payment cryptography.
- **ELQAVON ATM Suite:** ATM software supporting multiple ATM brands with remote management, monitoring and operations.
- **ELQAVON Card Issuance:** Instant card issuance solution for banks and financial institutions.
- **Access & Security Solutions:** Turnstiles, facial recognition, barrier gates, LPR, CCTV and anti-theft (EAS) systems.
- **Active:** A next-generation social media platform for people, businesses and communities.
- **Custom Solutions — And More:** Custom software, hardware integration and industry-specific solutions tailored to needs.

## Still needed for complete product pages

- Authentic product photographs or screenshots; the flyer imagery must remain clearly illustrative.
- Confirmed development and availability status for each product.
- Approved technical specifications, supported integration inventories and detailed use cases.
- Approved catalogue and technical datasheet PDFs, if available.
- Confirmation of demo and quotation workflows if they should use something other than email/contact sales.

Existing `src/config/products.js` and `src/data/portfolio.js` contain copy and statuses for ArkOne, ArkPay, OraChat, OraConnect and portfolio entries. These have not been mapped to the twelve showroom names because no approved alias mapping was supplied.

## Contact discrepancy in the artwork

The flyer image shows `www.elqavon.com` and `info@elqavon.com`. The approved visible site contact remains `https://elqavon.space` and `hello@elqavon.space`; the recreated page should use those values in semantic HTML.
