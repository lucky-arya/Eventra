# Decisions and Open Questions

## Confirmed decisions
- Brand: EVENTRA; tagline: “Celebrations Made Simple.”
- Initial market: Ghaziabad, Uttar Pradesh, India.
- Five categories: Decorations, Chef Services, Photography, Catering, Venues.
- Design: luxury editorial; split hero; premium navigation; desktop-first.
- Colours: navy `#20243B`, champagne gold `#B79B73`, ivory `#F8F5F0`, rose `#E9B8A8`.
- Fonts: Playfair Display for headings; Inter for body/UI.
- Frontend React + Vite JavaScript; backend Core PHP; database MySQL.
- Hosting target HostingInIndia Linux shared hosting; 10 GB storage stated.
- Actual media files stay on the hosting server; MySQL stores metadata/paths.
- No online payment integration. WhatsApp is the main enquiry/coordination channel.
- Admin and provider management panels are in scope; provider content requires admin approval.
- Individual service-category detail pages are paused/deferred for now.
- Enquiry Confirmation page has a generated visual reference and detailed UI specification.

## Unresolved — must verify before deployment
- Exact HostingInIndia plan and control panel (do not assume cPanel).
- PHP and MySQL/MariaDB versions; PHP extensions; max upload/post sizes; execution limits.
- Storage quota, bandwidth, inode limits, backup/restore policy, SSL, rewrite rules and cron availability.
- Domain name and final public URL.
- Official Eventra WhatsApp number (international format), phone, email and social links.
- Actual logo master/vector file; current logo image is only a raster reference.
- Final business address/service coverage and business hours.
- Whether confirmation emails are required and which mail provider/SMTP is available.
- Real package pricing, guest limits, inclusions, cancellation policy and response-time commitment.
- Actual team details, verified provider credentials, customer reviews, statistics and portfolio permissions.
- Provider onboarding requirements and whether provider portal is required for first launch.
- Whether customer enquiries need email notifications to admin.
- Retention policy for customer data and uploaded media.

## Assumptions to keep explicit
- Prices, names, reviews, statistics, event dates, contact details and email shown in generated mockups are examples only.
- “24 hours” shown in one confirmation mockup is not a committed SLA.
- A sample email confirmation strip does not mean email delivery is configured.
- Hosting plan capacity and control panel have not been independently verified.
