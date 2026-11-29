# EVENTRA — User Journeys

## Customer discovery to enquiry
1. Visitor lands on homepage.
2. Explores a service category or curated package.
3. Reviews details, photos and inclusions.
4. Starts a WhatsApp enquiry or completes the custom enquiry form.
5. If form is used, backend validates and stores enquiry in MySQL.
6. Backend returns a secure enquiry reference/token.
7. Confirmation page retrieves and displays the actual saved enquiry.
8. Staff reviews the enquiry and contacts the customer through configured channels.

## WhatsApp handoff
- Construct a prefilled message with service/package context and optional enquiry reference.
- Encode the message safely.
- Open official WhatsApp click-to-chat URL.
- Do not claim a booking is confirmed; the link only starts a conversation.

## Admin enquiry workflow
New → Contacted → In Discussion → Converted or Closed. These are operational enquiry states, not payment/booking statuses. Admin can inspect event requirements, add internal notes, update status and open WhatsApp.

## Provider submission workflow
Provider submits/updates profile, services or portfolio → Pending Review → Admin reviews → Approved / Request Changes / Rejected. Only approved content is public.
