-- ============================================================================
-- EVENTRA Database Seed Data
-- Seed: 001_initial_seed.sql
-- Description: Seeds initial service categories, packages, and site settings
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Site Settings
-- ----------------------------------------------------------------------------
INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('site_name', 'Eventra'),
('tagline', 'Celebrations Made Simple.'),
('service_area', 'Ghaziabad, Uttar Pradesh'),
('phone', '+91 98765 43210'),
('email', 'hello@eventra.in'),
('address', 'Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India'),
('business_hours', 'Mon - Sun: 9:00 AM - 9:00 PM'),
('whatsapp_number', '+91 98765 43210'),
('instagram_url', 'https://instagram.com/eventra.in'),
('facebook_url', 'https://facebook.com/eventra.in'),
('youtube_url', 'https://youtube.com/@eventra'),
('pinterest_url', 'https://pinterest.com/eventra')
ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`);

-- ----------------------------------------------------------------------------
-- 2. Service Categories (Exactly the 5 Approved Categories)
-- ----------------------------------------------------------------------------
INSERT INTO `service_categories` (`id`, `name`, `slug`, `short_description`, `display_order`, `status`) VALUES
(1, 'Decorations', 'decorations', 'Transform spaces with elegance and bespoke themes.', 1, 'published'),
(2, 'Chef Services', 'chef-services', 'Professional chefs offering culinary excellence for your event.', 2, 'published'),
(3, 'Photography', 'photography', 'Capture every precious moment with candid and traditional coverage.', 3, 'published'),
(4, 'Catering', 'catering', 'Delicious food, live counters, and customized event menus.', 4, 'published'),
(5, 'Venues', 'venues', 'Stunning banquet halls and outdoor venues for every occasion.', 5, 'published')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`), `short_description` = VALUES(`short_description`);

-- ----------------------------------------------------------------------------
-- 3. Sample Packages
-- ----------------------------------------------------------------------------
INSERT INTO `packages` (`name`, `slug`, `event_type`, `description`, `price_amount`, `price_label`, `guest_min`, `guest_max`, `inclusions_json`, `display_order`, `status`) VALUES
(
  'Royal Celebration',
  'royal-wedding-celebration',
  'Wedding',
  'Perfect for grand weddings and milestone receptions.',
  150000.00,
  '₹1,50,000+ onwards',
  100,
  200,
  '["Elegant Stage & Mandap Decor", "Candid & Traditional Photography", "Premium Catering Buffet", "Dedicated Event Manager"]',
  1,
  'published'
),
(
  'Elegant Affair',
  'grand-anniversary-gala',
  'Anniversary / Intimate',
  'Ideal for intimate celebrations, engagements, and private parties.',
  75000.00,
  '₹75,000+ onwards',
  50,
  100,
  '["Bespoke Theme Decor", "Live Chef & Food Stations", "Photography Highlights", "Personalized Event Support"]',
  2,
  'published'
),
(
  'Celebration Plus',
  'executive-corporate-gala',
  'Grand Event / Corporate',
  'Comprehensive solution for large gatherings and corporate galas.',
  250000.00,
  '₹2,50,000+ onwards',
  200,
  500,
  '["Premium Lighting & Decor", "Multi-Cuisine Buffet Counters", "Full Cinema Video & Photo Coverage", "On-Site Coordination Team"]',
  3,
  'published'
)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- ----------------------------------------------------------------------------
-- 4. Initial Gallery Albums
-- ----------------------------------------------------------------------------
INSERT INTO `gallery_albums` (`id`, `title`, `slug`, `category`, `description`, `event_date`, `display_order`, `status`) VALUES
(
  1,
  'Regal Heritage Palace Wedding',
  'regal-heritage-palace-wedding',
  'Decorations',
  'Opulent floral mandap and crystal chandelier installation at grand banquet ballroom in Raj Nagar, Ghaziabad.',
  '2026-11-12',
  1,
  'published'
),
(
  2,
  'Gourmet Sangeet Feast & Live Grills',
  'gourmet-sangeet-feast-live-grills',
  'Chef Services',
  'Interactive live cooking stations and curated North Indian & Awadhi delicacies.',
  '2026-11-05',
  2,
  'published'
),
(
  3,
  'Candid Golden Hour Bridal Portraits',
  'candid-golden-hour-bridal-portraits',
  'Photography',
  'Stunning daylight editorial portraiture and candid family laughter captures.',
  '2026-10-28',
  3,
  'published'
),
(
  4,
  'Enchanted Floral Forest Reception',
  'enchanted-floral-forest-reception',
  'Venues',
  'Fairytale botanical styling with fairy lights canopy in an open lawn setting.',
  '2026-10-15',
  4,
  'published'
)
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

-- ----------------------------------------------------------------------------
-- 5. Initial Admin Account (Default: AdminPassword123!)
-- ----------------------------------------------------------------------------
INSERT INTO `admins` (`name`, `email`, `password_hash`, `role`, `is_active`) VALUES
(
  'Eventra Admin',
  'admin@eventra.in',
  '$2y$10$46tFMpJe8gFVa1FjIltl2.UcBtduNDP6IZNALNoJkNdm2yZ/LcpnK',
  'super_admin',
  1
)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- ----------------------------------------------------------------------------
-- 6. Initial Sample Providers & Services (Milestone 10)
-- ----------------------------------------------------------------------------
INSERT INTO `providers` (`id`, `name`, `business_name`, `email`, `phone`, `password_hash`, `bio`, `status`) VALUES
(
  1,
  'Rajesh Verma',
  'Royal Mandap Art & Decor',
  'partner@eventra.in',
  '+91 98101 22334',
  '$2y$10$wKSRDlH0V4fKiby9sG/PMe5Rl4/lQhJFRfA/3C570XzcyJGY9x85G',
  'Award-winning wedding decorator based in Indirapuram, specializing in bespoke floral stages, theme setups, and LED lighting.',
  'approved'
),
(
  2,
  'Chef Ananya Kapoor',
  'Curated Flavors Gourmet Catering',
  'ananya@curatedflavors.com',
  '+91 98711 44556',
  '$2y$10$wKSRDlH0V4fKiby9sG/PMe5Rl4/lQhJFRfA/3C570XzcyJGY9x85G',
  'Ex-Oberoi Executive Chef offering bespoke live gourmet stations, Awadhi royal buffets, and continental fusion delicacies.',
  'approved'
),
(
  3,
  'Devendra Singh',
  'The Grand Amber Courtyard',
  'ambercourtyard@ghaziabadvenues.com',
  '+91 98188 55443',
  '$2y$10$wKSRDlH0V4fKiby9sG/PMe5Rl4/lQhJFRfA/3C570XzcyJGY9x85G',
  'Luxury banquet lawn and heritage ballroom on NH-24 with capacity up to 800 guests, valet parking, and bridal suites.',
  'pending'
)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

INSERT INTO `provider_services` (`id`, `provider_id`, `category_id`, `title`, `description`, `status`) VALUES
(1, 1, 1, 'Imperial Floral Stage & Mandap', 'Custom fresh rose and jasmine mandap with crystal chandelier drape styling.', 'approved'),
(2, 1, 1, 'Cocktail & Haldi Bohemian Decor', 'Bright marigold, macramé, and pastel drapery for day celebrations.', 'approved'),
(3, 2, 2, 'Live Gourmet Pan-Asian & Awadhi Stations', 'Interactive live cooking stations and curated North Indian & Awadhi delicacies.', 'approved'),
(4, 3, 5, 'Grand Amber Banquet Hall & Lawns', 'Spacious royal banquet venue for up to 800 guests with central air conditioning.', 'pending')
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);
