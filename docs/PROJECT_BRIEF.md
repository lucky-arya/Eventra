# EVENTRA — Project Brief

## Overview
EVENTRA (“Celebrations Made Simple.”) is a premium event-services website initially serving Ghaziabad, Uttar Pradesh, India. It helps customers discover five event service categories, browse curated packages and event inspiration, then contact the business through WhatsApp.

## Business model and scope
- Website discovery and enquiry; no online payment or checkout.
- Enquiries are saved in MySQL and coordinated by staff over WhatsApp/phone.
- Admin manages content, packages, gallery media, enquiries and provider submissions.
- Providers can submit profile/service/portfolio information for approval.
- Initial service categories: Decorations, Chef Services, Photography, Catering, Venues.

## Users
1. Visitor/customer: explores pages and submits an enquiry.
2. Admin/staff: manages enquiries and website content.
3. Provider: submits and maintains information subject to admin approval.

## Stack
React + Vite (JavaScript), Core PHP APIs, MySQL, HostingInIndia Linux shared hosting (10 GB stated storage; exact hosting plan and limits unverified).

## Media
Image/video files are stored on the hosting server; MySQL stores metadata and relative paths. No external cloud media storage. Optimisation, thumbnails, upload validation and storage monitoring are required.

## Success criteria
- Clear premium brand experience across all public pages.
- Fast, responsive and accessible experience.
- Enquiry form reliably persists to database and displays a truthful confirmation.
- WhatsApp enquiry links are correctly configured.
- Admin can maintain site content without code edits.
- Provider content is not public until approved.
- Deployable on the confirmed shared-hosting environment.

## Out of scope
- Online payments, cart, checkout, wallet or payment gateway.
- Complex marketplace matching, bidding or vendor payouts.
- Cloud media storage providers.
- Public customer registration unless explicitly requested later.
- Building individual service category detail pages right now; they are deferred.
