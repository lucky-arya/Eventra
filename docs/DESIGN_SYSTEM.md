# EVENTRA — Design System

## Brand direction
Luxury editorial, premium Indian celebration imagery, spacious layouts, elegant serif headlines, restrained gold accents and warm ivory surfaces. Maintain consistency across all pages.

## Colour tokens
| Token | Hex | Usage |
|---|---|---|
| `--color-navy` | `#20243B` | Header strip, hero overlays, footer, strong headings |
| `--color-gold` | `#B79B73` | Primary CTA, fine borders, icons, rules |
| `--color-ivory` | `#F8F5F0` | Main page background |
| `--color-rose` | `#E9B8A8` | Soft accent, floral highlight |
| `--color-soft-gold` | `#F3E5D3` | Callout/card surfaces |
| `--color-text` | `#292B35` | Body text |
| `--color-muted` | `#77747A` | Secondary copy |
| `--color-success` | `#27845C` | Success states only |

## Typography
- Display/headings: Playfair Display, weights 400–700; italic gold emphasis permitted.
- Body/UI: Inter, weights 400–700.
- Desktop reference scale: hero 58–64px; section title 34–40px; card title 22–26px; body 15–16px; nav 13–14px; labels 13px; helper 12px.
- Mobile scale: hero 36–40px; section titles 27–30px; body 14–15px.

## Layout and spacing
- Desktop design canvas: 1440px wide.
- Max content width: 1320px; typical container width 90–92%.
- Header: top strip ~24px; main nav ~72px.
- Section vertical spacing: 64–80px desktop; reduce thoughtfully on mobile.
- Grid gap: 20–28px.
- Avoid over-cardifying every section; vary editorial compositions.

## Shape, border and shadow
- Small radius 8px; standard cards 14–18px; pill buttons 30px.
- Fine warm border e.g. `#E8D4BE`.
- Subtle shadow: `0 4px 16px rgba(32,36,59,.06)`.
- Avoid heavy borders and high-contrast drop shadows.

## Buttons
- Primary: champagne gold fill, navy text, Inter 14px/600, 46–50px height, pill radius.
- Secondary: navy fill, white text, pill radius.
- Outline: transparent, gold 1–1.5px border, navy text.
- WhatsApp CTA uses message/WhatsApp icon plus concise action label.
- Hover/focus/active/disabled states required; 200–250ms transition; accessible focus ring.
- Minimum touch target 44×44px.

## Navigation
- Slim navy top strip with location/social links.
- Ivory main nav, logo left, links centered, WhatsApp CTA right.
- Active page uses gold underline. Mobile uses accessible drawer/hamburger.

## Images and decoration
- Use premium real event imagery with Indian celebration context.
- Use consistent image ratios within each component; crop intentionally with object-fit.
- Botanical gold line art may decorate hero/banner edges but must not obscure content.
- Use optimized local/server media; avoid embedding huge unoptimized originals.

## Icons
Use Lucide-style outline icons consistently. Examples: check, message-circle, mail, phone, map-pin, calendar-days, users, clipboard-list, camera, image, menu. Keep icon stroke/size consistent; do not mix unrelated icon styles.

## Responsive behaviour
- Desktop: multi-column editorial composition.
- Tablet: reduce columns and spacing; keep reading order logical.
- Mobile: stack hero, summary cards and footer; vertical timeline; compact nav; full-width CTAs when helpful. Never merely scale down the desktop canvas.

## CSS starter tokens
```css
:root {
  --color-navy: #20243B;
  --color-gold: #B79B73;
  --color-ivory: #F8F5F0;
  --color-rose: #E9B8A8;
  --color-soft-gold: #F3E5D3;
  --color-text: #292B35;
  --color-muted: #77747A;
  --color-success: #27845C;
  --font-heading: "Playfair Display", Georgia, serif;
  --font-body: "Inter", Arial, sans-serif;
  --container-width: 1320px;
  --header-height: 72px;
  --section-spacing: 72px;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --radius-pill: 30px;
  --shadow-card: 0 4px 16px rgba(32,36,59,.06);
  --transition-default: 220ms ease;
}
```
