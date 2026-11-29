# EVENTRA — Celebrations Made Simple

A luxury editorial event-services discovery and enquiry website for **EVENTRA**, serving Ghaziabad, Uttar Pradesh, India.

---

## 🛠 Tech Stack

- **Frontend**: React 19, Vite, JavaScript, Tailwind CSS, Lucide Icons, React Router
- **Backend**: Core PHP JSON APIs (`/api/v1/`)
- **Database**: MySQL (InnoDB, utf8mb4_unicode_ci)
- **Deployment**: Linux Shared Hosting (e.g., HostingIndia), server-stored media

---

## 📁 Repository Structure

```
Eventra/
├── frontend/                     # React + Vite application
│   ├── src/
│   │   ├── components/           # UI and Layout components
│   │   │   ├── layout/           # TopBar, Navbar, Footer
│   │   │   └── ui/               # Buttons, Cards, etc.
│   │   ├── layouts/              # PublicLayout, AdminLayout, ProviderLayout
│   │   ├── pages/
│   │   │   ├── public/           # Home, Services, Packages, Gallery, About, FAQ, Contact
│   │   │   ├── admin/            # Admin panel pages (Milestones 8-9)
│   │   │   └── provider/         # Provider portal pages (Milestone 10)
│   │   ├── styles/               # design-tokens.css, global.css
│   │   ├── utils/                # api.js, whatsapp.js, helpers.js
│   │   ├── config.js             # Central client config
│   │   ├── App.jsx               # Application routes
│   │   └── main.jsx              # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                      # Core PHP API
│   ├── api/
│   │   ├── index.php             # API Router & Entry point
│   │   └── v1/
│   │       ├── public/           # Public endpoints
│   │       ├── admin/            # Admin endpoints
│   │       └── provider/         # Provider endpoints
│   ├── config/                   # DB & app configuration
│   ├── lib/                      # Database (PDO), Response, Validation
│   └── uploads/                  # Local media storage (images, videos, thumbnails)
├── database/                     # MySQL database migrations & seed data
│   ├── migrations/               # Schema definitions
│   └── seeds/                    # Seed data
├── design-assets/                # Visual reference PNGs & logo
├── docs/                         # Specification & design system documentation
├── technical/                    # Architecture, database schema, API contracts
└── AGENT.md                      # Source of truth and implementation instructions
```

---

## 🚀 Local Development Setup

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at `http://localhost:5173`.

### 2. Backend API (PHP)

Using PHP's built-in development server:

```bash
cd backend
php -S localhost:8000 -t api
```

The Vite dev server proxies `/api` calls to `http://localhost:8000`.

### 3. Database (MySQL)

1. Create a MySQL database:
   ```sql
   CREATE DATABASE eventra CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Import migration and seed:
   ```bash
   mysql -u root -p eventra < database/migrations/001_initial_schema.sql
   mysql -u root -p eventra < database/seeds/001_initial_seed.sql
   ```
3. Copy `backend/config/config.example.php` to `backend/config/config.php` and configure DB credentials.

---

## 🎨 Design System Quick Reference

- **Midnight Navy**: `#20243B`
- **Champagne Gold**: `#B79B73`
- **Ivory**: `#F8F5F0`
- **Rose**: `#E9B8A8`
- **Soft Gold**: `#F3E5D3`
- **Headings**: Playfair Display (Serif)
- **Body & UI**: Inter (Sans-serif)
