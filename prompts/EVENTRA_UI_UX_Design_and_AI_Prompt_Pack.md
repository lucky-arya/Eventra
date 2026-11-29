# EVENTRA --- UI/UX Design & AI Generation Prompt Pack

**Brand tagline:** Celebrations Made Simple.\
**Initial market:** Ghaziabad, India\
**Design direction:** Premium luxury editorial\
**Primary platform:** Desktop-first responsive website\
**Document purpose:** Use these prompts in Gamma, Figma AI, v0, Lovable,
Bolt, Framer AI, or another UI-generation tool to create a consistent
set of Eventra screens.

------------------------------------------------------------------------

## 1. Project overview

Eventra is a premium event-services discovery and enquiry website. It
helps customers explore event services, browse curated packages and
event inspiration, and contact the team through WhatsApp.

### Services

1.  Decorations
2.  Chef Services
3.  Photography
4.  Catering
5.  Venues

### Important product rules

-   Do **not** add online payments, checkout, wallet, or payment gateway
    screens.
-   Customer enquiries and booking discussions happen through WhatsApp
    click-to-chat with a prefilled message.
-   Do not invent real provider names, testimonials, ratings, customer
    counts, or business claims. Use clearly marked sample
    content/placeholders until verified information is supplied.
-   Keep the experience simple and easy to navigate. Do not turn it into
    a complex marketplace or SaaS product.
-   Build desktop layouts first, then adapt them for tablet and mobile.
-   All imagery should feel like premium real event photography, not
    generic clip art.
-   The public site, admin panel, and provider panel should share one
    coherent design system while having appropriate differences in
    density and navigation.

------------------------------------------------------------------------

## 2. Brand and visual design system

Use these values consistently in every screen.

### Colours

  -----------------------------------------------------------------------
  Token                   Hex                     Usage
  ----------------------- ----------------------- -----------------------
  Midnight Navy           `#20243B`               Primary text, dark
                                                  sections, navigation
                                                  accents

  Champagne Gold          `#B79B73`               Highlights, icons,
                                                  borders, premium
                                                  accents

  Ivory                   `#F8F5F0`               Main page background

  Rose                    `#E9B8A8`               Soft accent, subtle
                                                  decorative details

  White                   `#FFFFFF`               Cards and content
                                                  surfaces

  Muted Text              `#6F7078`               Secondary descriptions
  -----------------------------------------------------------------------

### Typography

-   Headings: **Playfair Display** (or a visually similar elegant
    serif).
-   Body, labels, forms, and buttons: **Inter**.
-   Use large editorial headlines with restrained italic gold emphasis.
-   Keep body copy highly readable. Avoid overly small text.

### Visual language

-   Premium editorial composition with generous whitespace.
-   Rounded image corners and softly rounded cards.
-   Fine champagne-gold borders and subtle shadows.
-   Use tasteful botanical line-art accents sparingly.
-   Use high-quality photography of Indian celebrations, event decor,
    elegant dining, venues, chefs, and photographers.
-   Avoid excessive gradients, glassmorphism, neon colours, cartoon
    illustrations, and dense dashboard-like layouts on the customer
    website.
-   Buttons should be clear, accessible, and consistent.
-   Primary CTA: champagne-gold button on navy or ivory.
-   Secondary CTA: outlined navy/gold button.

### Shared navigation

Desktop header: - Eventra wordmark on the left. - Center navigation:
Home, Services, Packages, Gallery, About, Contact. - Right side:
WhatsApp enquiry CTA. - Keep the header clean and premium; use a sticky
header only if it does not obstruct content.

Footer: - Eventra wordmark and tagline. - Short brand description. -
Quick links. - Five service links. - Contact details placeholders. -
Social media link placeholders. - WhatsApp CTA. - Copyright line.

### Responsive rules

-   Desktop: full editorial layouts and multi-column grids.
-   Tablet: reduce columns and preserve comfortable spacing.
-   Mobile: compact header with menu, stacked hero, single-column cards,
    swipeable horizontal category chips where useful, large tap targets,
    and sticky WhatsApp CTA only if it does not cover content.
-   Do not simply shrink desktop screens; redesign their hierarchy for
    small screens.

------------------------------------------------------------------------

## 3. Global prompt to establish the design system

Use this prompt first in your design tool. Then use the screen-specific
prompts below.

> **GLOBAL EVENTRA DESIGN PROMPT**
>
> Create a premium, modern, luxury-editorial website for EVENTRA, an
> event-services brand serving Ghaziabad, India. The tagline is
> "Celebrations Made Simple." Eventra helps people discover decorations,
> chef services, photography, catering, and venues, browse packages and
> event galleries, and enquire through WhatsApp.
>
> Use a consistent visual system: midnight navy `#20243B`, champagne
> gold `#B79B73`, ivory `#F8F5F0`, rose `#E9B8A8`, and white. Use
> Playfair Display-style serif typography for editorial headings and
> Inter-style sans serif typography for body text and controls. The mood
> should be elegant, warm, trustworthy, spacious, and premium.
>
> Use realistic premium event photography with Indian celebration
> contexts. Create a clean desktop-first responsive interface with
> generous whitespace, subtle gold rules, softly rounded cards,
> restrained shadows, and occasional botanical line-art accents. Keep
> layouts practical and buildable.
>
> The main customer action is WhatsApp enquiry. Do not include online
> payments, checkout, cart, wallet, or payment gateway flows. Do not
> invent verified customer reviews, ratings, statistics, provider
> credentials, or prices. Use editable placeholders where real
> information is not available.
>
> Maintain the same header, footer, button styles, spacing, typography,
> card treatment, and image treatment across all public pages. Produce
> high-fidelity UI screens, not abstract mood boards.

------------------------------------------------------------------------

## 4. Public website screens

### Screen 01 --- Homepage: full-page design

**Purpose:** Introduce Eventra, show its services, build trust, and
encourage WhatsApp enquiries.

> Design a complete high-fidelity desktop homepage for EVENTRA using the
> established global design system. Include these sections in this
> order:
>
> 1.  Premium navigation with Eventra wordmark, Home, Services,
>     Packages, Gallery, About, Contact, and a WhatsApp enquiry button.
> 2.  Split hero: left side has a small eyebrow label, large serif
>     headline such as "Every Celebration, Beautifully Brought
>     Together," a short supporting paragraph, a primary "Explore
>     Services" CTA, and a secondary "Chat on WhatsApp" CTA. Right side
>     has one striking premium event photograph showing elegant
>     celebration decor.
> 3.  Five service category cards: Decorations, Chef Services,
>     Photography, Catering, Venues. Each card has a distinct
>     photograph, concise description, and "Explore" link.
> 4.  Popular packages preview with three or four cards, sample package
>     titles, short inclusions, and "Enquire on WhatsApp" buttons. Mark
>     all prices as editable sample placeholders if shown.
> 5.  Featured Event Gallery preview with an editorial image grid and
>     "View All Events" link.
> 6.  Why Choose Eventra: premium services, experienced professionals,
>     reliable coordination, creative ideas, and dedicated support.
>     Avoid unsupported factual claims.
> 7.  How It Works: Explore Services → Choose a Package → Connect on
>     WhatsApp → Celebrate with Ease.
> 8.  Customer testimonials preview using clearly marked placeholder
>     reviews, not fabricated real endorsements.
> 9.  FAQ preview with a link to all FAQs.
> 10. Strong navy-and-gold WhatsApp CTA banner.
> 11. Complete footer.
>
> Keep the page visually balanced, premium, spacious, and
> conversion-focused. Use realistic Indian event photography. Do not
> make every section a card grid; vary the composition.

### Screen 02 --- Services overview

> Design the Eventra Services overview page. Reuse the shared header and
> footer. Start with an elegant title area: "Services for Every Special
> Moment," a concise introduction, and a tasteful event photograph or
> image collage. Display five clearly differentiated service cards:
> Decorations, Chef Services, Photography, Catering, and Venues. Each
> card should include a premium image, short description, and "Explore
> Service" link. Add a small "Not sure what you need?" WhatsApp enquiry
> banner. Keep the page simple and avoid filters or complex marketplace
> controls.

### Screen 03 --- Service category listing template

> Create a reusable Eventra service-category listing page template. Use
> a category-specific hero title and image, a short introduction, and a
> clean grid of service offerings. Each listing card should show a large
> image, service name, short description, optional "Starting from" price
> placeholder, and WhatsApp enquiry CTA. Include simple
> category-specific filters only if useful, such as event type or
> service style. Add a short FAQ block and related services near the
> bottom. Do not invent provider details or prices; use editable
> placeholders. Demonstrate the template for **Decorations**; it must be
> reusable for Chef Services, Photography, Catering, and Venues.

### Screen 04 --- Service detail page

> Design a detailed Eventra service page for one selected offering.
> Include breadcrumb navigation, a large editorial hero image, service
> title, concise overview, key inclusions, optional add-ons, a small
> image gallery, "How this service works," related packages, FAQs, and a
> prominent WhatsApp enquiry CTA. Use clear sections and scannable
> content. Do not add cart or checkout. Use placeholders for details
> that require confirmation. Make the template reusable across all five
> service categories.

### Screen 05 --- Popular packages listing

> Design the Eventra Packages page with the heading "Thoughtfully
> Curated Packages" and a short supporting sentence. Display a clean
> grid of three or four premium package cards per visible row, with
> large event photography, package name, suitable event type, short
> description, key inclusions, and an optional editable "Starting from
> ₹\_\_\_\_" placeholder. Include a simple category filter such as All,
> Birthday, Wedding, Anniversary, and Corporate. Every card should have
> an "Enquire on WhatsApp" CTA. Add a note that packages can be
> customised. Do not create checkout, cart, payment, or booking
> confirmation flows.

### Screen 06 --- Package detail page

> Create an Eventra package detail page. Show a large hero image,
> package name, short description, suitable event types, inclusions
> grouped by category, optional add-ons, customisation note, editable
> price placeholder, and a WhatsApp enquiry panel. Include related
> gallery photos and FAQs. The enquiry CTA should communicate the
> selected package in its WhatsApp message. Do not include payment or
> checkout.

### Screen 07 --- Featured Event Gallery

> Design the Eventra Featured Event Gallery page in a premium editorial
> style. Use a centered "Featured Event Gallery" heading and a short
> introduction. Add category filter chips: All Events, Birthdays,
> Weddings, Anniversaries, Corporate, and Other. Display a balanced
> masonry or asymmetric grid of high-quality event photographs. Each
> tile may show a discreet event label and media count. Use a play icon
> only for actual video placeholders. Add a "View Event" interaction
> concept for opening an event album. Finish with a navy WhatsApp CTA
> banner. Keep the images dominant and avoid heavy borders or excessive
> text.

### Screen 08 --- Event album/detail

> Design an Eventra event album detail page. Include a breadcrumb, event
> title, event category, short event description, and a responsive photo
> gallery with optional video thumbnails. Provide a clear
> back-to-gallery link and a WhatsApp CTA for customers interested in a
> similar event. Use sample content clearly as placeholder material.
> Keep the gallery image-led and elegant.

### Screen 09 --- About Eventra

> Design an About Eventra page that communicates the brand story,
> approach, and service philosophy. Include an editorial hero with the
> headline "Thoughtful Planning. Beautiful Celebrations." Add a concise
> brand introduction, mission and values, a section explaining the
> customer-first approach, a tasteful image collage of event moments,
> and a final WhatsApp CTA. Do not invent founding dates, team size,
> awards, or years of experience. Use placeholders for any facts that
> must be confirmed.

### Screen 10 --- Why Choose Eventra

> Design a dedicated "Why Choose Eventra" page section/page. Use a split
> layout with a large elegant event photograph on one side and a
> headline such as "Your Celebration, Our Priority" on the other.
> Present six concise value points: Premium Services, Expert
> Professionals, Trusted Coordination, Creative Designs, Dedicated
> Support, and Memorable Experiences. Use restrained navy-and-gold
> icons. Do not make unverifiable guarantees or claims. Add a compact
> "How It Works" sequence and a WhatsApp CTA.

### Screen 11 --- How It Works

> Design a simple Eventra "How It Works" page. Explain four steps using
> clear numbered visual blocks: 1. Explore Services, 2. Choose Your
> Package, 3. Connect on WhatsApp, 4. Celebrate with Ease. Add one short
> explanation per step and a supporting event image. Make it obvious
> that the Eventra team discusses requirements and availability through
> WhatsApp. Do not imply that a booking is confirmed online.

### Screen 12 --- Customer Testimonials

> Design a premium Eventra Customer Testimonials page. Use the heading
> "Real Stories. Happy Celebrations." Display review cards with
> star-rating visuals, customer name placeholders, event type, and
> concise review text placeholders. If customer photographs are used,
> label them as sample imagery until approved. Add carousel navigation
> or a simple responsive grid. Include a trust/quality section, but do
> not invent review counts, ratings, or customer statistics. End with a
> WhatsApp CTA.

### Screen 13 --- FAQ page

> Design a clean Eventra FAQ page using accordion rows grouped into:
> General, Services, Packages & Pricing, Enquiries & Booking, and
> Payments. The answers must explain that customers enquire and
> coordinate through WhatsApp, that package details and prices may vary
> by requirements, and that availability is confirmed by the Eventra
> team. Do not claim that online payments are supported. Include a
> search field only if it remains visually simple. Add a "Still have a
> question?" WhatsApp CTA.

### Screen 14 --- Contact / Enquiry page

> Design the Eventra Contact page. Include a warm heading, short
> invitation to discuss an upcoming event, WhatsApp contact card,
> phone/email placeholders, service area "Ghaziabad, India" (editable),
> and a simple enquiry form with name, phone number, event type,
> tentative date, location, and message. The form should be clearly
> presented as an enquiry request, not an instant booking. Include a
> WhatsApp CTA. Do not show a payment form or card details.

### Screen 15 --- WhatsApp enquiry handoff state

> Design a small, polished confirmation or handoff state that appears
> when a customer clicks "Enquire on WhatsApp." Explain that WhatsApp
> will open with a prefilled enquiry message and the customer can review
> and send it. Show a sample message preview with editable placeholders
> for service/package name and event details. Include "Continue to
> WhatsApp" and "Go Back" actions. Do not claim that an enquiry has been
> sent before the customer sends the WhatsApp message.

### Screen 16 --- Search / no-results state (optional)

> Design a minimal search results page for Eventra. Show the search
> query, relevant service/package/gallery results in simple cards, and a
> helpful empty state when no results are found. The empty state should
> invite the visitor to contact Eventra on WhatsApp for assistance. Keep
> search lightweight; do not add complex marketplace filters.

### Screen 17 --- 404 / error state

> Design a friendly Eventra 404 page using the established ivory, navy,
> and gold style. Use the message "Looks like this celebration took a
> different turn." Provide buttons for "Back to Home" and "Explore
> Services," plus a small WhatsApp help link. Keep it elegant and
> simple.

------------------------------------------------------------------------

## 5. Admin panel screens

The admin panel is for Eventra staff to manage website content,
enquiries, packages, galleries, and provider submissions. It should be
practical and more information-dense than the public site while
retaining the brand palette.

### Admin shared layout prompt

> Design a clean Eventra admin dashboard for desktop. Use a left
> sidebar, compact top bar, page title, clear content area, and
> consistent tables/forms. Use navy for navigation, ivory/light
> surfaces, champagne-gold accents, and Inter typography. Prioritise
> clarity, legibility, and efficient management over decorative styling.
> Include clear empty, loading, success, and error states. Do not
> include payment management because the website does not process online
> payments.

### Admin Screen A01 --- Login

> Create an Eventra admin login screen with wordmark, email/username
> field, password field, show/hide password control, remember-me option,
> and sign-in button. Include validation and an error state. Keep the
> design secure, minimal, and premium. Do not add public customer
> registration.

### Admin Screen A02 --- Dashboard overview

> Design the Eventra admin dashboard. Show summary cards for new
> enquiries, pending provider submissions, active packages, and
> published gallery albums. Add a recent enquiries table, recent
> activity list, and quick actions for adding a package, uploading
> gallery media, and reviewing enquiries. Use sample values clearly
> marked as placeholders.

### Admin Screen A03 --- Enquiry management

> Design an admin enquiries screen with a table showing enquiry ID,
> customer name, phone, service/event type, event date, received date,
> and status. Add simple search and filters for New, Contacted, In
> Discussion, Converted, and Closed. Provide a detail drawer/page with
> the customer message and a button to open WhatsApp. Do not add online
> payment status.

### Admin Screen A04 --- Enquiry detail

> Design an enquiry detail screen showing customer contact details,
> event requirements, selected service/package, event date, location,
> customer message, internal notes, status selector, and activity
> history. Provide a click-to-WhatsApp action. Make editing and status
> changes clear and safe.

### Admin Screen A05 --- Service category management

> Design a service category management screen with a table or card list
> for the five categories: Decorations, Chef Services, Photography,
> Catering, and Venues. Include category image, title, short
> description, display order, published/draft status, and edit action.
> Add a clear "Add Category" action.

### Admin Screen A06 --- Service content editor

> Design a form for creating/editing a service page. Include title,
> category, short description, full description, cover image upload,
> gallery upload, inclusions, optional add-ons, FAQs, display order, and
> publish/draft control. Show upload progress and validation feedback.
> Keep fields grouped logically.

### Admin Screen A07 --- Package management

> Design a packages management screen with package name, category/event
> type, price label, status, last updated, and edit action. Include
> create, edit, duplicate, and archive actions. Make clear that
> displayed prices are editable content and that enquiries are handled
> through WhatsApp, not checkout.

### Admin Screen A08 --- Package editor

> Design a package editor form with package name, event type,
> description, cover image, inclusions, optional add-ons, editable price
> or "Request a quote" label, gallery images, FAQs, display order, and
> publish status. Include a preview panel showing how the package card
> will appear on the public website.

### Admin Screen A09 --- Gallery management

> Design an event gallery management screen. Show albums with cover
> thumbnails, album title, category, media count, publish status, and
> last updated. Include filters by category and status. Provide actions
> to add album, edit, preview, publish, and archive.

### Admin Screen A10 --- Gallery album editor / media upload

> Design an album editor with title, event category, description, event
> date (optional), cover image, multi-image upload, video upload,
> thumbnail preview, reorder controls, alt-text fields, and
> publish/draft status. Show file type/size guidance, upload progress,
> and validation errors. The interface should make it clear that media
> is stored on the hosting server.

### Admin Screen A11 --- Provider management

> Design a provider management page with provider name, service
> category, contact details, submission date, and approval status.
> Include Pending, Approved, and Rejected filters. Provide provider
> detail review and approve/reject actions. Use sample provider data
> only.

### Admin Screen A12 --- Provider detail/review

> Design a provider review page showing provider profile information,
> service categories, description, submitted portfolio images, contact
> details, and admin review notes. Include Approve, Request Changes, and
> Reject actions with confirmation states. Do not expose private
> provider information publicly.

### Admin Screen A13 --- Website content/settings

> Design a simple website settings screen for managing the Eventra logo,
> tagline, contact phone, WhatsApp number, email, service area, social
> links, homepage hero content, and footer details. Use clear
> save/cancel actions and unsaved-changes feedback. Do not add
> complicated system configuration.

### Admin Screen A14 --- Admin users (optional)

> Design a basic admin user management screen with name, email, role,
> status, and last login. Include invite/add admin and deactivate
> actions. Keep role options simple, such as Super Admin and Content
> Manager. Do not overbuild permissions.

------------------------------------------------------------------------

## 6. Provider panel screens

The provider panel lets approved providers maintain their profiles and
submit service/portfolio information for Eventra admin review. Providers
should not be able to publish content directly without approval.

### Provider shared layout prompt

> Design a simple Eventra provider portal with a compact sidebar, top
> bar, clear forms, and a friendly professional tone. Use the same navy,
> champagne-gold, and ivory palette. Keep the provider workflow
> straightforward. Clearly label submitted content as Pending Review
> until approved by Eventra admin.

### Provider Screen P01 --- Provider login

> Design a provider login page with email/phone field, password,
> show/hide control, sign-in button, forgot-password link, and a help
> contact link. Do not mix it with the public customer experience.

### Provider Screen P02 --- Provider dashboard

> Design a provider dashboard showing profile completion, approval
> status, submitted services, portfolio submission status, and recent
> admin feedback. Add quick actions to edit profile and submit portfolio
> media. Use realistic placeholder content.

### Provider Screen P03 --- Provider profile

> Design a provider profile editor with business/display name, contact
> person, phone, email, service categories, service area, short bio,
> detailed description, and profile image/logo upload. Include save
> draft and submit for review actions. Make privacy expectations clear.

### Provider Screen P04 --- Provider services

> Design a provider services screen where a provider can add or edit the
> services they offer, with service title, category, description,
> inclusions, optional pricing guidance, and service area. Submissions
> must show Pending Review until approved. Do not add customer checkout
> or direct payment features.

### Provider Screen P05 --- Portfolio manager

> Design a provider portfolio manager with image/video upload, captions,
> category, event type, and submission status. Include thumbnail
> previews, reorder controls, upload progress, and a note that submitted
> media requires admin approval before public display.

### Provider Screen P06 --- Provider enquiry/referral view (optional)

> If Eventra decides to share selected enquiries with providers, design
> a limited enquiry view showing only the information necessary for that
> provider to respond. Include enquiry status and contact action. Do not
> expose unrelated customer data. If providers will not receive
> enquiries directly, omit this screen entirely.

------------------------------------------------------------------------

## 7. Reusable component prompts

Use these prompts to generate consistent components after the main
screens.

### Buttons

> Create a reusable Eventra button system: primary champagne-gold filled
> button, secondary navy outline button, subtle text link, and WhatsApp
> CTA variant. Include default, hover, focus, disabled, and loading
> states. Ensure strong contrast and comfortable tap targets.

### Cards

> Create reusable Eventra cards for service categories, packages,
> gallery albums, testimonials, and provider listings. Use consistent
> corner radius, image ratio, spacing, typography, and subtle borders.
> Each card type should have a clear content hierarchy and appropriate
> action.

### Forms

> Create a reusable Eventra form system with labels, required
> indicators, helper text, validation errors, success states, disabled
> fields, select controls, date input, text area, and file upload. Keep
> the design accessible and consistent with the brand.

### Navigation and footer

> Create responsive Eventra desktop navigation, mobile navigation
> drawer, and full website footer. Maintain the same wordmark, links,
> spacing, CTA, and colours across all pages.

### Accordion

> Create an accessible FAQ accordion for Eventra with clear open/closed
> states, keyboard focus, and generous touch targets. Use fine gold
> separators and avoid heavy card borders.

### Empty, loading, and error states

> Create a consistent set of Eventra empty, loading, success, and error
> states for enquiry tables, gallery albums, package lists, uploads, and
> forms. Keep copy concise and helpful.

------------------------------------------------------------------------

## 8. Suggested screen-generation workflow

Generate screens in this order so the design system stays consistent:

1.  Global design system and homepage.
2.  Services overview and service category template.
3.  Service detail template.
4.  Packages listing and package detail.
5.  Featured gallery and event album detail.
6.  About, Why Choose Eventra, and How It Works.
7.  Testimonials and FAQ.
8.  Contact and WhatsApp handoff.
9.  Search, 404, and other utility states.
10. Admin login and dashboard.
11. Admin enquiries and enquiry detail.
12. Admin service/category and package management.
13. Admin gallery and media upload.
14. Admin provider review and website settings.
15. Provider login, dashboard, profile, services, and portfolio.

For every generated screen: - Ask the tool to preserve the global design
system. - Generate desktop at a wide 1440px canvas first. - Generate a
mobile adaptation after approving the desktop layout. - Use the same
header/footer and component patterns. - Review text for spelling and
consistency. - Replace all sample names, prices, reviews, statistics,
and contact details with verified information before launch.

------------------------------------------------------------------------

## 9. Functional design notes for implementation

These notes help keep the UI aligned with the intended simple build.

-   Frontend: React + Vite (JavaScript).
-   Backend: Core PHP APIs.
-   Database: MySQL.
-   Hosting: Linux shared hosting; confirm the exact HostingInIndia
    package, control panel, PHP version, storage quota, and upload
    limits before deployment.
-   Public website, admin panel, and provider panel can be separate
    route groups in the same React application.
-   Store actual uploaded images/videos on the hosting server. Store
    media paths and metadata in MySQL.
-   Do not depend on Cloudinary, AWS S3, Firebase Storage, or another
    external media-storage service.
-   Validate uploads by file type, size, and safe filename. Generate
    thumbnails and optimise large images. Restrict script execution in
    upload directories.
-   Keep private backups and sensitive files outside the public web root
    where hosting permits.
-   WhatsApp links should use the official click-to-chat format with a
    URL-encoded prefilled message.
-   No payment gateway or checkout is part of the current scope.
-   Confirm whether the hosting account supports the required PHP/MySQL
    versions, rewrite rules, SSL, cron jobs (if needed), and upload
    limits.

------------------------------------------------------------------------

## 10. Final master prompt for generating a connected multi-screen prototype

> Using the approved Eventra design system, create a connected
> high-fidelity responsive website prototype covering the public
> customer experience and the essential admin/provider workflows.
>
> Public screens: Homepage, Services, Service Category Listing, Service
> Detail, Packages, Package Detail, Featured Gallery, Event Album
> Detail, About, Why Choose Eventra, How It Works, Testimonials, FAQ,
> Contact/Enquiry, WhatsApp Handoff, Search Results, and 404.
>
> Admin screens: Login, Dashboard, Enquiries, Enquiry Detail, Service
> Categories, Service Editor, Packages, Package Editor, Gallery Albums,
> Album/Media Editor, Provider Management, Provider Review, Website
> Settings, and optional Admin Users.
>
> Provider screens: Login, Dashboard, Profile, Services, and Portfolio
> Manager.
>
> Use shared components and consistent navigation. Make the primary
> customer journey: Homepage → Explore a Service or Package → Review
> Details → Enquire on WhatsApp. Make the admin journey: Login → Review
> Enquiries → Manage Website Content → Review Provider Submissions. Make
> the provider journey: Login → Maintain Profile → Submit
> Services/Portfolio → Await Admin Approval.
>
> Do not create online payment, checkout, cart, wallet, or payment
> gateway flows. Do not invent real testimonials, ratings, statistics,
> provider credentials, or prices. Use clearly marked placeholders. Keep
> the experience simple, polished, accessible, and realistic to
> implement with React, Core PHP, and MySQL on Linux shared hosting.

------------------------------------------------------------------------

**End of document --- EVENTRA UI/UX Design & AI Generation Prompt Pack**
