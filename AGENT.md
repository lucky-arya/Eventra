# AGENT.md — EVENTRA Website Project

> This file is the source of truth for an AI coding agent working on EVENTRA. Follow it together with the documents in `docs/`, `technical/`, and `prompts/`.

## 1. Mission
Build a polished, responsive, maintainable event-services website for **EVENTRA** with a premium editorial visual identity. Customers discover services, browse packages and event galleries, and submit enquiries that are coordinated through WhatsApp. Staff manage content and enquiries through an admin panel. Providers may submit profiles/services/portfolio items for admin review.

**Brand tagline:** “Celebrations Made Simple.”  
**Initial service area:** Ghaziabad, Uttar Pradesh, India.

## 2. Non-negotiable product constraints
- Keep the product intentionally simple. It is an event-services discovery and enquiry website, not a complex marketplace or SaaS platform.
- **No online payments, payment gateway, checkout, cart, wallet, or payment-status workflow.**
- WhatsApp click-to-chat is the primary customer conversion and follow-up path. Use a configured business number and URL-encoded prefilled message. Do not invent the number.
- Frontend: **React + Vite, JavaScript** (not TypeScript unless the owner explicitly changes this).
- Backend: **Core PHP** APIs; avoid adding Laravel or another framework without approval.
- Database: **MySQL**.
- Hosting target: **HostingIndia Linux shared hosting**, stated storage allowance **10 GB**. Exact plan/control panel, PHP version, MySQL version, upload limits, bandwidth, cron support, SSL, rewrite support and backup facilities remain to be verified. Do not assume cPanel; the account may use another control panel.
- Store actual image/video files on the hosting server. Store paths and metadata in MySQL. **Do not use Cloudinary, AWS S3, Firebase Storage or another external cloud media store.**
- Build public site, admin panel and provider panel as route groups in one React application unless a concrete technical reason requires separation.
- Build incrementally, one page/feature at a time. Do not scaffold a huge overengineered system before validating the foundation.

## 3. Service categories
Use exactly these five initial categories:
1. Decorations
2. Chef Services
3. Photography
4. Catering
5. Venues

Do not create additional categories without approval. Individual category detail-page implementation has been **paused/deferred**. Existing Decorations, Chef Services and Photography images are visual references only; do not continue those detail pages unless asked. Catering and Venues detail screens are not yet designed.

## 4. Brand and design system
- Midnight Navy: `#20243B`
- Champagne Gold: `#B79B73`
- Ivory: `#F8F5F0`
- Rose: `#E9B8A8`
- Soft Gold: `#F3E5D3`
- Main text: `#292B35`
- Muted text: `#77747A`
- Success: `#27845C` (use sparingly)
- Headings: **Playfair Display** (serif)
- Body/UI: **Inter** (sans-serif)
- Style: luxury editorial, spacious, elegant, warm, trustworthy; premium Indian event photography; subtle gold rules; restrained shadows; softly rounded cards; occasional botanical line-art accents.
- Homepage decisions: **split hero**, **premium navigation**, **editorial visual style**, desktop-first, then responsive adaptations.
- Keep the header, footer, typography, buttons, spacing, card treatment and image treatment consistent across all pages.
- Avoid generic SaaS dashboards on the public website. Admin/provider tools may be denser and more utilitarian while retaining brand colours.

## 5. Customer journey and conversion
Primary journey:
`Homepage → Service or Package → Details → WhatsApp enquiry`

A custom enquiry form may capture event type, date, location, guest count, budget range and requirements. On successful submission, the backend saves the enquiry and returns a reference ID. The UI then displays the **Enquiry Confirmation** page with actual submitted details. Do not claim an enquiry was received until the server confirms persistence.

The Enquiry Confirmation page is a designed screen and has a detailed specification in `docs/ENQUIRY_CONFIRMATION_PAGE_SPEC.md`. It should:
- Show a clear success state, enquiry reference, and actual enquiry summary.
- Explain the next steps without promising an unverified response SLA.
- Offer Explore Services and WhatsApp follow-up.
- Handle loading, invalid/missing enquiry, and server error states.
- Protect customer information: do not expose records through guessable sequential IDs. Use a secure opaque token or authenticated retrieval.
- Only show an email confirmation notice if email delivery is actually configured and successful. Do not fabricate email sending.

## 6. Website page inventory and current status
Refer to `docs/PAGE_INVENTORY.md` for the complete status table. Current design progress:
- Homepage — full-page desktop visual reference created.
- Services overview — desktop reference created.
- Packages listing — desktop reference created.
- About Us — desktop reference created.
- Event Gallery — desktop reference created.
- Contact Us — desktop reference created.
- FAQ section — homepage section visual reference created; dedicated FAQ page still optional/not finalised.
- Decorations detail — visual reference created; detail-page implementation deferred.
- Chef Services detail — visual reference created; detail-page implementation deferred.
- Photography detail — visual reference created; detail-page implementation deferred.
- Enquiry Confirmation — visual reference created and detailed UI specification written.
- Catering and Venues detail pages — not designed; deferred with other category details.
- Package detail page, custom enquiry page, search/404, responsive mobile/tablet, admin and provider screens — not yet visually completed/approved.

Important distinction: generated images are **visual references**, not code, exact design files, or proof that every text label is accurate. Recreate them as responsive components and verify all copy.

## 7. Scope for admin and provider panels
### Admin panel
- Secure admin login.
- Dashboard overview.
- Enquiry list, filters and enquiry detail/status management.
- Manage five service categories and service content.
- Manage packages and inclusions/prices or “Request a quote” labels.
- Manage event albums, images, videos, thumbnails, ordering and publication.
- Provider review/approval.
- Website settings: logo, tagline, contact details, WhatsApp number, service area, social links and homepage content.
- Optional simple admin-user management only if required.

### Provider panel
- Provider login.
- Dashboard.
- Profile management.
- Service submissions.
- Portfolio/media submissions.
- Show submission status (Pending Review/Approved/Changes Requested/Rejected).
- Providers must not publish directly. Admin approval is required before public display.

No public customer account/registration is currently required. Do not add it by default.

## 8. Technical architecture and implementation principles
- React/Vite builds static assets for shared hosting.
- Core PHP exposes JSON APIs under a predictable `/api/` path.
- MySQL stores users, categories, service content, packages, enquiries, gallery albums/media metadata, provider profiles/submissions, settings and audit timestamps.
- Media binaries live in server directories. MySQL stores relative paths and metadata only.
- Prefer prepared statements (PDO or mysqli), server-side validation, output escaping, CSRF protection where cookie-authenticated, secure password hashing (`password_hash`/`password_verify`), authorization checks on every protected endpoint, and rate limiting/abuse controls for public forms where practical.
- Do not store secrets in the React bundle. Use server-side configuration outside the public web root when hosting permits.
- Keep upload directories non-executable. Validate MIME/type and extension, enforce size limits, generate safe random filenames, restrict accepted formats, and create optimized image derivatives/thumbnails. Never trust the original filename or client MIME type alone.
- Keep private backups and sensitive files outside `public_html` where possible. Protect database dumps and logs.
- Monitor 10 GB storage usage; compress videos, limit upload size, generate thumbnails, and establish a retention/backup plan. Confirm actual hosting quota and bandwidth.
- Use HTTPS. Configure correct CORS only if frontend/API origins differ.
- Do not hardcode contact numbers, email addresses, package prices, testimonials, ratings, team biographies, business statistics or provider credentials. Use clearly marked placeholders until supplied/verified.

## 9. WhatsApp rules
- Store the official WhatsApp business number in admin-managed settings, not scattered through components.
- Use the `https://wa.me/<international-number>?text=<encoded-message>` pattern.
- Number must be digits only with country code; do not invent it.
- Prefill context such as service/package name and enquiry reference where appropriate.
- Opening WhatsApp does not itself confirm a booking. State clearly that it starts a conversation only.

## 10. Content and data integrity
- All sample images, names, package names, prices, dates, customer reviews, star ratings, statistics, email addresses and phone numbers shown in mockups are placeholders unless explicitly verified by the owner.
- Do not publish fabricated testimonials or imply sample portfolio images are real Eventra client work.
- Use “Starting from” or “Request a quote” only when the business confirms the pricing model.
- Do not promise a 24-hour response or any other SLA unless confirmed.
- Keep sample content clearly marked in seed/demo data.

## 11. Recommended build sequence
1. Inspect the actual repository and report existing files before changing anything.
2. Confirm hosting constraints and environment requirements; keep unknowns documented.
3. Set up React/Vite, routing, shared CSS tokens and lint/build scripts.
4. Implement shared header/footer, responsive navigation, buttons and typography.
5. Build public homepage and Services/Packages/Gallery/About/Contact using reusable components and supplied assets.
6. Build enquiry form + PHP endpoint + MySQL persistence + confirmation page.
7. Implement WhatsApp handoff with configured number.
8. Build admin authentication and enquiry management.
9. Build category/package/gallery CMS and server-side media uploads.
10. Build provider submission/approval flow if still required for launch.
11. Implement mobile/tablet responsive layouts and accessibility.
12. QA, security review, backup/restore test and shared-hosting deployment.

Do not skip directly to the admin panel before the public foundation and enquiry path work.

## 12. Working method for the agent
- Start each session by reading this file and relevant docs.
- Inspect the current repository before editing. Preserve existing working code and conventions.
- Work in small milestones. Before a milestone, state files/areas to change; after it, report what changed and how to test.
- Never claim code, tests, deployment, database changes or integrations succeeded unless actually executed and verified.
- Do not invent credentials, URLs, environment values or business contact information.
- Ask one concise question only when a missing decision blocks safe implementation. Otherwise use the documented defaults and record assumptions.
- Prefer small, understandable modules and reusable components over abstractions that do not solve a real need.
- Do not introduce dependencies without a clear need.
- Keep an `.env.example` with placeholders, never real secrets.
- Provide setup, local development, database migration/import and deployment instructions as the implementation evolves.
- update the md files as we proceed further.

## 13. Definition of done for each page
- Matches approved brand tokens and shared components.
- Responsive at desktop, tablet and mobile breakpoints.
- Real data or clearly marked placeholders; no invented claims.
- Buttons and links have working destinations/actions.
- Loading, empty, error and success states considered.
- Accessible semantic structure, labels, keyboard focus and contrast.
- No console errors; build/lint/tests pass where configured.
- API interactions validate server responses and handle failure.
- No private customer/provider data leaks.

## 14. Immediate next recommended task
The last designed screen is the **Enquiry Confirmation Page**. The owner has asked to pause individual service-category detail pages. A sensible next design/implementation step is to finish the **Custom Event Enquiry Page** and connect it end-to-end to PHP/MySQL and the confirmation page, or proceed to Package Detail Page if the owner chooses. Do not resume category detail pages without instruction.

## 15. Source documents
- `docs/PROJECT_BRIEF.md`
- `docs/DECISIONS_AND_OPEN_QUESTIONS.md`
- `docs/PAGE_INVENTORY.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/USER_JOURNEYS.md`
- `docs/ENQUIRY_CONFIRMATION_PAGE_SPEC.md`
- `technical/ARCHITECTURE.md`
- `technical/DATABASE_SCHEMA_PROPOSAL.md`
- `technical/API_CONTRACTS.md`
- `prompts/EVENTRA_UI_UX_Design_and_AI_Prompt_Pack.md`
- `prompts/NEXT_SCREEN_PROMPTS.md`
