# Proposed Technical Architecture

## High-level topology
`Browser → React/Vite static app → Core PHP JSON API → MySQL`

Media upload path:
`Admin/provider browser → authenticated PHP upload endpoint → server filesystem`

Media metadata path:
`PHP API → MySQL (relative path, MIME/type, size, dimensions, owner, status)`

WhatsApp:
`React CTA → wa.me click-to-chat URL with URL-encoded message`

## Shared-hosting deployment shape (verify actual account paths)
```text
/home/account/
├── public_html/
│   ├── index.html                 # Vite build entry
│   ├── assets/                    # hashed JS/CSS/static build assets
│   ├── api/                       # PHP API (or rewrite to PHP app)
│   └── uploads/                   # only public, approved media; no script execution
└── private/
    ├── config/                    # secrets/config outside web root if supported
    ├── backups/                   # database + media backups
    └── logs/
```
If private storage outside web root is not available, use the safest host-supported protected location and deny direct access. Do not expose SQL dumps, credentials or private provider documents.

## Frontend
- React + Vite, JavaScript.
- React Router (or equivalent simple routing).
- Shared design tokens and components.
- Public, `/admin/*`, and `/provider/*` route groups.
- API base URL from build-time environment configuration; no secrets in frontend env.

## Backend
- Core PHP JSON endpoints.
- Central config/database connection.
- Request validation, authorization middleware/helpers, consistent JSON response envelope.
- Prepared SQL statements.
- Secure password hashing and session handling.
- Role checks for admin/provider operations.
- CSRF protection if cookie sessions are used; secure HttpOnly/SameSite cookies.
- Rate limit public enquiry endpoint where practical.

## Media storage
- Store files on hosting server only.
- Use random server-generated filenames; never trust client path/name.
- Validate extension + detected MIME + file signature where feasible.
- Restrict image/video formats and file sizes.
- Re-encode/resize images, create thumbnails, compress/transcode video where host capacity allows.
- Prevent PHP/script execution in upload directories using host-supported rules.
- Keep private files outside public web root or serve through an authorized endpoint.
- Track storage use against stated 10 GB quota.

## Hosting verification checklist
Ask HostingInIndia/support or inspect the account for: exact plan, panel, PHP version, MySQL/MariaDB version, extensions (PDO MySQL, fileinfo, GD/Imagick), max upload/post size, execution time, memory, inode quota, storage quota, bandwidth, SSL, URL rewrite, cron, backup policy, SSH/Composer availability and public/private directory paths.

## Deployment
1. Build React static assets (`npm run build`).
2. Upload `dist/` contents to document root.
3. Configure SPA fallback rewrite for non-file routes, without swallowing `/api` requests.
4. Deploy PHP API and private configuration.
5. Create MySQL database/user and import schema.
6. Configure HTTPS, CORS if needed, upload rules and permissions.
7. Test enquiry save/retrieve, admin login, media upload, WhatsApp links, backups and mobile routes.
