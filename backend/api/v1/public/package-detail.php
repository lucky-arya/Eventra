<?php
/**
 * EVENTRA — Package Detail API Endpoint
 * 
 * GET /api/v1/public/packages/{slug}
 */

$slug = $_ROUTE_PARAMS['slug'] ?? '';

if (empty($slug)) {
    jsonError('Package slug is required.', 400, 'MISSING_SLUG');
}

try {
    $db = getDb();
    $stmt = $db->prepare('
        SELECT 
            p.*,
            m.relative_path AS cover_image_path,
            m.alt_text AS cover_image_alt
        FROM `packages` p
        LEFT JOIN `media` m ON p.cover_media_id = m.id
        WHERE p.slug = :slug AND p.status = \'published\'
        LIMIT 1
    ');
    $stmt->execute([':slug' => $slug]);
    $package = $stmt->fetch();

    if (!$package) {
        throw new Exception('Not found in DB, try fallback');
    }

    $package['inclusions'] = json_decode($package['inclusions_json'] ?? '[]', true);
    $package['addons'] = json_decode($package['addons_json'] ?? '[]', true);
    unset($package['inclusions_json'], $package['addons_json']);

    jsonSuccess($package);

} catch (Throwable $e) {
    // Local dev fallback mapping for all 6 curated packages
    $slugMap = [
        'royal-wedding-celebration' => [
            'id' => 1,
            'name' => 'Royal Wedding Celebration',
            'slug' => 'royal-wedding-celebration',
            'event_type' => 'Wedding',
            'tagline' => 'Opulent Grandeur for Your Most Sacred Day',
            'description' => 'Our flagship all-inclusive wedding package designed for regal Ghaziabad celebrations. Features lavish stage & mandap floral installations, cinematic multi-camera photo & drone coverage, gourmet multi-cuisine buffet spreads, and end-to-end on-ground event management.',
            'price_label' => '₹ 1,50,000* onwards',
            'guest_range' => '150 – 300 guests',
            'guest_min' => 150,
            'guest_max' => 300,
            'image' => 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
            'inclusions' => [
                'Grand Mandap & Entrance Floral Styling (Exotic Imported & Local Flora)',
                'Opulent Couple Stage with Luxury Backdrop & Ambient Spotlights',
                '2 Candid + 2 Traditional Photographers (Full Day Event Coverage)',
                'Cinematic Teaser Video (3 mins) + Full HD Wedding Highlight Film',
                'Deluxe Live Buffet Catering (4 Starters, 6 Mains, 3 Desserts, Live Chaat Counter)',
                'Professional Concert-Grade Sound Setup, Dynamic Moving Heads & Haze',
                'Senior On-Ground Event Coordinator managing vendor timeline & guest flow',
            ],
            'addons' => [
                'Live Shehnai & Sitar Welcome Ensemble',
                'Low-Fog Smoke & Pyro Cold Sparkular Fountains for Couple Entry',
                'Custom 3D Monogram Projection on Ballroom Dance Floor',
                'Live Barista Artisan Coffee & Mocktail Lounge',
            ],
            'timeline' => [
                ['step' => '1', 'title' => 'Initial Consultation', 'desc' => 'We meet on WhatsApp or at our Ghaziabad office to discuss your dates, guest count, and floral theme preferences.'],
                ['step' => '2', 'title' => 'Theme & Menu Tasting', 'desc' => 'Preview stage mockups, select your floral color palette, and customize your multi-course banquet menu.'],
                ['step' => '3', 'title' => 'Logistics Finalization', 'desc' => 'Our production team coordinates directly with your venue management, power requirements, and load-in schedules.'],
                ['step' => '4', 'title' => 'Flawless Execution', 'desc' => 'Our dedicated on-ground lead ensures every detail runs like clockwork while you celebrate stress-free.'],
            ],
        ],
        'grand-anniversary-gala' => [
            'id' => 2,
            'name' => 'Grand Anniversary Gala',
            'slug' => 'grand-anniversary-gala',
            'event_type' => 'Anniversary',
            'tagline' => 'Timeless Romance Reimagined for Milestone Jubilees',
            'description' => 'An intimate, luxurious affair crafted specifically for milestone Silver, Golden, and Diamond anniversaries. Blends warm candlelight ambiance with gourmet chef counters and acoustic melodies.',
            'price_label' => '₹ 75,000* onwards',
            'guest_range' => '50 – 100 guests',
            'guest_min' => 50,
            'guest_max' => 100,
            'image' => 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
            'inclusions' => [
                'Bespoke Memory Lane Photo Gallery Arch & Fairy Light Canopy',
                'Custom Candlelit Floral Dining Table Centerpieces & Linen Styling',
                'Gourmet 3-Course Live Chef Counter Dinner with Artisan Plating',
                'Dedicated Candid Event Photographer (5 Hours with Instant Digital Highlights)',
                'Live Acoustic Background Singer / Instrumental Duo & Sound System',
                'Tiered Custom Milestone Celebration Cake with Sparklers',
            ],
            'addons' => [
                'Vintage Champagne / Sparkling Wine Toast Setup',
                'Custom Printed Keepsake Menus for Each Guest',
                'Memory Video Montage Screen & HD Projector Setup',
            ],
            'timeline' => [
                ['step' => '1', 'title' => 'Concept & Memory Curation', 'desc' => 'We collect your cherished family photographs and milestones to design the nostalgic memory arch.'],
                ['step' => '2', 'title' => 'Menu Customization', 'desc' => 'Select fine dining dishes curated to the couple’s favourite regional and international cuisines.'],
                ['step' => '3', 'title' => 'Venue Styling', 'desc' => 'Transform your banquet hall, lawn, or residence into a candlelit wonderland.'],
                ['step' => '4', 'title' => 'Unforgettable Evening', 'desc' => 'Warm toasts, heartfelt music, and seamless dining coordination.'],
            ],
        ],
        'bespoke-birthday-extravaganza' => [
            'id' => 3,
            'name' => 'Bespoke Birthday Extravaganza',
            'slug' => 'bespoke-birthday-extravaganza',
            'event_type' => 'Birthday',
            'tagline' => 'High-Energy, Wonderfully Playful Celebrations',
            'description' => 'A joyful, immersive celebration suitable for children milestone birthdays, sweet 16s, or milestone 30th/50th bashes with customized themes, interactive food stations, and lively entertainment.',
            'price_label' => '₹ 45,000* onwards',
            'guest_range' => '40 – 80 guests',
            'guest_min' => 40,
            'guest_max' => 80,
            'image' => 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
            'inclusions' => [
                'Custom Theme Backdrop (Superheroes, Floral Garden, Retro Disco, or Vintage Gold)',
                'Organic Balloon Arches, Neon Signage & Prop Photo-Booth',
                'Interactive Live Street Food, Chaat Counter & Pizza/Pasta Bar',
                'Dedicated Birthday Photographer with Same-Day Web Album',
                'High-Energy Master of Ceremonies (Emcee) with Fun Family Games',
                'Multi-Tier Themed Fondant Birthday Cake',
            ],
            'addons' => [
                'Magic Show / Live Puppet Performance (for kids parties)',
                'Cotton Candy & Chocolate Fountain Station',
                'Personalized Return Gift Hampers & Boxes',
            ],
            'timeline' => [
                ['step' => '1', 'title' => 'Theme Selection', 'desc' => 'Pick from dozens of trendy themes or share your Pinterest board with our creative team.'],
                ['step' => '2', 'title' => 'Entertainment & Menu', 'desc' => 'Finalize finger foods, live stations, games, and music playlists.'],
                ['step' => '3', 'title' => 'Day-of Setup', 'desc' => 'Full venue transformation completed 2 hours prior to guest arrival.'],
                ['step' => '4', 'title' => 'Party Time', 'desc' => 'Emcee leads games, cake cutting, and high-energy music.'],
            ],
        ],
        'executive-corporate-gala' => [
            'id' => 4,
            'name' => 'Executive Corporate Gala',
            'slug' => 'executive-corporate-gala',
            'event_type' => 'Corporate',
            'tagline' => 'Impeccable Professionalism & Premium Production',
            'description' => 'Designed for corporate annual meets, brand product launches, investor summits, and awards galas with seamless AV, stagecraft, and executive buffet dining.',
            'price_label' => '₹ 95,000* onwards',
            'guest_range' => '100 – 250 attendees',
            'guest_min' => 100,
            'guest_max' => 250,
            'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
            'inclusions' => [
                'Corporate Stage Backdrop, Podium & High-Res LED Video Wall AV Setup',
                'Concert-Grade PA Sound System, Cordless Microphones & Lapel Mics',
                'Executive Multi-Cuisine Buffet Lunch/Dinner & Refreshment Coffee Station',
                'Professional Corporate Event Photography & 4K Keynote Videography',
                'Registration Desk Setup, Digital Badging & Usher Coordination',
                'Ambient Stage & Spotlight Lighting with Tech Operator on site',
            ],
            'addons' => [
                'Live Web-Streaming to YouTube/Zoom with multi-camera switch',
                'Custom Trophy / Memento Design & Production',
                'DJ & Cocktail Finger Food Setup for Post-Conference Mixer',
            ],
            'timeline' => [
                ['step' => '1', 'title' => 'RFP & Agenda Review', 'desc' => 'We review your event agenda, speech timings, and branding requirements.'],
                ['step' => '2', 'title' => 'Technical Dry Run', 'desc' => 'Complete sound, microphone, and presentation slide rehearsals.'],
                ['step' => '3', 'title' => 'Conference Execution', 'desc' => 'Flawless session transitions, audio-visual operation, and executive dining.'],
                ['step' => '4', 'title' => 'Media Delivery', 'desc' => 'Edited keynote videos, photos, and highlight reel delivered within 72 hours.'],
            ],
        ],
        'vibrant-sangeet-cocktail-night' => [
            'id' => 5,
            'name' => 'Vibrant Sangeet & Cocktail Night',
            'slug' => 'vibrant-sangeet-cocktail-night',
            'event_type' => 'Wedding',
            'tagline' => 'Electric Beats, Illuminated Dance Floor & Starry Ambiance',
            'description' => 'The ultimate pre-wedding celebration featuring energetic beats, state-of-the-art intelligent lighting, LED dance floor, and mouth-watering cocktail finger foods.',
            'price_label' => '₹ 85,000* onwards',
            'guest_range' => '100 – 200 guests',
            'guest_min' => 100,
            'guest_max' => 200,
            'image' => 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
            'inclusions' => [
                'Illuminated LED Dance Floor (16x16 ft) & Custom DJ Console Truss',
                'Intelligent Moving Heads, Laser Beams, Blinders & Heavy Fog Machine',
                'Live Tandoor Counters, Kebabs & Cocktail Finger-Food Pass Service',
                'Party Candid Photography & Drone Cinematic Reels',
                'Top-Tier Bollywood/Punjabi DJ + Live Dhol Players for Grand Entry',
                'Neon Photo-Op Booth with Quirkly Indian Wedding Signage',
            ],
            'addons' => [
                'Molecular Mocktail Bar with Dry Ice Smoke Effects',
                'Bespoke Choreographer Rehearsal Coordination',
                'LED Glow Sticks & Foam Baton Party Favors for the Dance Floor',
            ],
            'timeline' => [
                ['step' => '1', 'title' => 'Playlist & Dance Schedule', 'desc' => 'Coordinate family dance sequences and DJ tracklists.'],
                ['step' => '2', 'title' => 'Acoustic & Lighting Rigging', 'desc' => 'Setup LED floor, lighting rig, and high-bass audio systems.'],
                ['step' => '3', 'title' => 'Cocktail & Tandoor Service', 'desc' => 'Hot, sizzling kebabs and refreshing mocktails served continuously.'],
                ['step' => '4', 'title' => 'High-Energy Dance Party', 'desc' => 'Non-stop music, live dhol beats, and confetti blast moments.'],
            ],
        ],
        'intimate-rooftop-soiree' => [
            'id' => 6,
            'name' => 'Intimate Rooftop Soirée',
            'slug' => 'intimate-rooftop-soiree',
            'event_type' => 'Anniversary',
            'tagline' => 'Warm Festoon Lights, Sizzling Grills & Cozy Bohemian Vibes',
            'description' => 'An enchanting rooftop or garden gathering featuring warm vintage festoon canopies, live artisanal barbecue grills, comfortable lounge seating, and acoustic melodies.',
            'price_label' => '₹ 35,000* onwards',
            'guest_range' => '25 – 50 guests',
            'guest_min' => 25,
            'guest_max' => 50,
            'image' => 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
            'inclusions' => [
                'Boho Rugs, Low Moroccan Wooden Seating & Floor Cushions',
                'Warm Festoon Bulb Overhead Canopy & Candle Lanterns',
                'Live Barbecue Grills (Paneer Tikka, Gourmet Skewers, Sizzlers)',
                'Candid Casual Event Photography (3 Hours)',
                'Bluetooth High-Fidelity Audio Soundbar Setup with Curated Playlist',
                'Custom Welcome Blackboard Sign with Calligraphy',
            ],
            'addons' => [
                'Live Acoustic Guitarist & Vocalist (2 Hours)',
                'Cozy Bioethanol Fire Pit Setup with S’mores Kit',
                'Artisan Sangria & Mocktail Carafe Station',
            ],
            'timeline' => [
                ['step' => '1', 'title' => 'Rooftop Layout Plan', 'desc' => 'Survey your terrace or lawn to optimize seating, grill station, and fairy lights.'],
                ['step' => '2', 'title' => 'Atmospheric Styling', 'desc' => 'Drape festoons, set up low wooden tables, cushions, and brass lanterns.'],
                ['step' => '3', 'title' => 'Sizzling Barbecue', 'desc' => 'Chefs prepare skewers and appetizers fresh off the live grill.'],
                ['step' => '4', 'title' => 'Unwind Under the Stars', 'desc' => 'Enjoy cozy conversations, mellow music, and delicious dining.'],
            ],
        ],
    ];

    if (isset($slugMap[$slug])) {
        jsonSuccess($slugMap[$slug]);
    }

    jsonNotFound('Package not found.');
}
