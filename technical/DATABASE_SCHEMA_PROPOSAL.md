# MySQL Database Schema Proposal

This is a starting proposal, not an executed migration. Review fields and retention rules before production.

## Tables

### `admins`
- `id` BIGINT UNSIGNED PK
- `name` VARCHAR(120)
- `email` VARCHAR(190) UNIQUE
- `password_hash` VARCHAR(255)
- `role` ENUM('super_admin','content_manager')
- `is_active` TINYINT(1)
- `created_at`, `updated_at` DATETIME

### `providers`
- `id` BIGINT UNSIGNED PK
- `name`, `email`, `phone`
- `password_hash` VARCHAR(255)
- `business_name` VARCHAR(190) NULL
- `bio` TEXT NULL
- `status` ENUM('pending','approved','changes_requested','rejected','suspended')
- `created_at`, `updated_at`

### `service_categories`
- `id` BIGINT UNSIGNED PK
- `name` VARCHAR(120)
- `slug` VARCHAR(140) UNIQUE
- `short_description` VARCHAR(500) NULL
- `cover_media_id` BIGINT UNSIGNED NULL
- `display_order` INT DEFAULT 0
- `status` ENUM('draft','published')
- `created_at`, `updated_at`

### `services`
- `id` BIGINT UNSIGNED PK
- `category_id` FK → service_categories
- `title`, `slug` UNIQUE, `short_description`, `description`
- `cover_media_id` NULL
- `inclusions_json` JSON NULL (or normalized child table)
- `addons_json` JSON NULL
- `status` ENUM('draft','published')
- `display_order`, `created_at`, `updated_at`

### `packages`
- `id` BIGINT UNSIGNED PK
- `name`, `slug` UNIQUE, `event_type`, `description`
- `price_amount` DECIMAL(10,2) NULL
- `price_label` VARCHAR(100) NULL (e.g. “Request a quote”)
- `guest_min`, `guest_max` INT NULL
- `cover_media_id` NULL
- `inclusions_json` JSON NULL
- `addons_json` JSON NULL
- `status` ENUM('draft','published','archived')
- `display_order`, `created_at`, `updated_at`

### `enquiries`
- `id` BIGINT UNSIGNED PK
- `public_reference` VARCHAR(32) UNIQUE
- `public_token_hash` CHAR(64) UNIQUE (store hash, not raw token)
- `customer_name` VARCHAR(150)
- `customer_email` VARCHAR(190) NULL
- `customer_phone` VARCHAR(30)
- `event_type` VARCHAR(120)
- `preferred_date` DATE NULL
- `event_location` VARCHAR(255) NULL
- `guest_count` INT NULL; `guest_range` VARCHAR(80) NULL
- `budget_min`, `budget_max` DECIMAL(10,2) NULL
- `package_id` BIGINT UNSIGNED NULL FK → packages
- `message` TEXT NULL
- `status` ENUM('new','contacted','in_discussion','converted','closed') DEFAULT 'new'
- `submitted_at`, `updated_at` DATETIME

### `enquiry_services`
- `enquiry_id` FK → enquiries
- `category_id` FK → service_categories
- Composite PK (`enquiry_id`,`category_id`)

### `gallery_albums`
- `id` BIGINT UNSIGNED PK
- `title`, `slug` UNIQUE, `category` VARCHAR(120)
- `description` TEXT NULL
- `event_date` DATE NULL
- `cover_media_id` NULL
- `status` ENUM('draft','published','archived')
- `display_order`, `created_at`, `updated_at`

### `media`
- `id` BIGINT UNSIGNED PK
- `original_name` VARCHAR(255) (display only; never use as filesystem path)
- `stored_name` VARCHAR(255) UNIQUE
- `relative_path` VARCHAR(500)
- `thumbnail_path` VARCHAR(500) NULL
- `media_type` ENUM('image','video')
- `mime_type` VARCHAR(120)
- `size_bytes` BIGINT UNSIGNED
- `width`, `height`, `duration_seconds` INT NULL
- `alt_text` VARCHAR(255) NULL
- `uploaded_by_type` ENUM('admin','provider')
- `uploaded_by_id` BIGINT UNSIGNED
- `approval_status` ENUM('pending','approved','rejected')
- `created_at`

### `gallery_album_media`
- `album_id` FK → gallery_albums
- `media_id` FK → media
- `display_order` INT DEFAULT 0
- Composite PK (`album_id`,`media_id`)

### `provider_services`
- `id` BIGINT UNSIGNED PK
- `provider_id` FK → providers
- `category_id` FK → service_categories
- `title`, `description`
- `status` ENUM('pending','approved','changes_requested','rejected')
- `created_at`, `updated_at`

### `site_settings`
- `setting_key` VARCHAR(120) PK
- `setting_value` TEXT
- `updated_at` DATETIME

### `enquiry_notes` (optional)
- `id` BIGINT UNSIGNED PK
- `enquiry_id` FK → enquiries
- `admin_id` FK → admins
- `note` TEXT
- `created_at`

## Security and integrity notes
- Use InnoDB, utf8mb4, foreign keys and indexes on slugs/status/dates.
- Store password hashes only.
- Generate random public tokens; store only their hash. Do not expose sequential primary keys as authorization.
- Avoid storing unnecessary personal data. Define retention/deletion policy.
- Use transactions when saving enquiry + selected services.
- Validate all values server-side; never trust client-supplied price or status.
- Consider JSON support/version compatibility before using JSON columns; normalized child tables are a portable alternative.
