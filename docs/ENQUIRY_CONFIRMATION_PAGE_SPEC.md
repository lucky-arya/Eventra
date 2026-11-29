# EVENTRA — Enquiry Confirmation Page Specification

## Purpose
Reassure a customer that their enquiry was received, show a reference and summary, and explain the next steps. This page is reached only after successful server-side persistence.

## Visual hierarchy
1. Shared slim top info bar and ivory navigation.
2. Split hero: navy text panel on left, event/floral image on right; headline “Enquiry Confirmed!” with champagne italic emphasis.
3. Centered success component: navy circular badge, white check, fine gold border; heading “Your Enquiry Has Been Received!”; short supportive sentence.
4. Confirmation strip: email notice only when mail delivery is configured/confirmed; enquiry reference ID.
5. Enquiry summary card: image left (~36%), details right (~64%). Fields: event type, preferred date, estimated guests, selected services, customer message. Show only fields actually supplied.
6. “What’s Next?” horizontal four-step timeline: review enquiry, team contacts customer, discuss requirements, plan event. On mobile, vertical timeline.
7. Navy “Explore Services” promotional strip.
8. Optional share Eventra links.
9. Final navy WhatsApp CTA.
10. Shared footer.

## Design tokens
- Background: `#F8F5F0`.
- Navy: `#20243B`; gold: `#B79B73`; rose: `#E9B8A8`; soft gold: `#F3E5D3`.
- Headings: Playfair Display; body/UI: Inter.
- Hero heading desktop 58–64px; section heading 34–40px; body 15–16px; labels 13–15px.
- Success circle 76–88px; navy fill, white check, gold outline.
- Summary card: 16px radius, warm 1px border, subtle shadow, 24px padding.
- Buttons: pill shape, 46–50px height; gold primary/navy text; navy secondary/white text.
- Content max width 1320px; desktop spacing 64–80px.

## Data fields (conditional)
- enquiry_reference
- event_type
- preferred_date
- guest_count or guest_range
- selected_services (list)
- package_id/package_name (optional)
- event_location (optional)
- budget_range (optional)
- customer_message
- submitted_at
- customer_email (only display partially or fully according to privacy decision)

## Behaviour
- Load page data from a secure server-side lookup using a random opaque token or authenticated session.
- Do not rely on a sequential enquiry ID as an authorization secret.
- Do not put private personal data in query strings, browser storage or analytics events.
- Show skeleton/loading state while retrieving data.
- Show a friendly unavailable/error state if token is invalid/expired or API fails; provide Home/Contact/WhatsApp links.
- Confirmation status appears only after API confirms database commit.
- No email confirmation claim unless email was actually sent successfully.
- Avoid promising “within 24 hours” unless the business confirms that SLA.
- WhatsApp follow-up is optional and must use configured business number; it does not confirm a booking.

## Responsive behaviour
- Desktop: split hero; summary image/details two columns; four-step horizontal timeline.
- Tablet: hero can remain split if legible; summary may stack; timeline two-by-two or horizontal scroll only if accessible.
- Mobile: stacked hero; centered success state; full-width summary image then details; vertical timeline; full-width CTA; stacked footer.

## Accessibility
- Announce success message with an appropriate status/live region.
- Ensure heading order, meaningful alt text, keyboard focus and sufficient contrast.
- Icon-only social links require accessible names.
- Do not rely on green/gold colour alone to communicate success.
