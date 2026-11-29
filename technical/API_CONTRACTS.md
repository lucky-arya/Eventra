# Proposed PHP API Contracts

Prefix: `/api/v1`. JSON responses use a consistent envelope:
```json
{ "success": true, "data": {}, "message": "OK" }
```
Errors:
```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Please check the submitted fields.", "fields": {} } }
```

## Public endpoints
- `GET /public/settings` — public contact/social/service-area settings only; never return secrets.
- `GET /public/categories` — published categories.
- `GET /public/services` — published service summaries.
- `GET /public/packages` — published packages.
- `GET /public/packages/{slug}` — package detail.
- `GET /public/gallery/albums` — published albums.
- `GET /public/gallery/albums/{slug}` — album and approved media.
- `POST /public/enquiries` — validate and persist enquiry; return `public_reference` and one-time/opaque confirmation token. Do not return internal database ID.
- `GET /public/enquiries/confirmation/{token}` — securely return minimal confirmation data only; validate token and expiry policy.

## Admin endpoints (authenticated + role checked)
- `POST /admin/auth/login`, `POST /admin/auth/logout`, `GET /admin/auth/me`.
- `GET /admin/enquiries`, `GET /admin/enquiries/{id}`, `PATCH /admin/enquiries/{id}`.
- `POST /admin/enquiries/{id}/notes`.
- CRUD for categories, services, packages and gallery albums/media.
- `POST /admin/media` for validated upload; `DELETE /admin/media/{id}` with reference checks.
- `GET /admin/providers`, `GET /admin/providers/{id}`, `PATCH /admin/providers/{id}/review`.
- `GET/PATCH /admin/settings`.

## Provider endpoints (authenticated + ownership checked)
- `POST /provider/auth/login`, `POST /provider/auth/logout`, `GET /provider/auth/me`.
- `GET/PATCH /provider/profile`.
- `GET/POST/PATCH /provider/services` (own records only).
- `GET/POST/DELETE /provider/portfolio` (submissions remain pending until approved).

## Enquiry POST example
```json
{
  "customer_name": "Sample Customer",
  "customer_email": "customer@example.com",
  "customer_phone": "+91XXXXXXXXXX",
  "event_type": "Wedding",
  "preferred_date": "2027-02-14",
  "event_location": "Ghaziabad",
  "guest_count": 150,
  "service_category_ids": [1, 3, 4],
  "package_id": null,
  "budget_min": null,
  "budget_max": null,
  "message": "Please contact me about options."
}
```

## Enquiry success response example
```json
{
  "success": true,
  "data": {
    "reference": "EVT-<random-reference>",
    "confirmation_token": "<cryptographically-random-token>"
  },
  "message": "Your enquiry has been received."
}
```

## Implementation rules
- Validate and normalize every request on server.
- Use prepared statements and transactions.
- Enforce request size limits and rate limits for public form.
- Return generic auth errors; do not leak stack traces or SQL details.
- Use HTTPS; protect cookie sessions with Secure, HttpOnly and SameSite settings; add CSRF controls as appropriate.
- Admin/provider routes must check authentication, role and record ownership on every request.
- Public confirmation endpoint returns only the minimum fields needed and must use an unguessable token, preferably hashed in storage and time-limited.
- Never expose private media or unapproved provider submissions via public endpoints.
