-- Global Reference Taxonomy Seed for ONVER Digital Business Platform
-- Contains ONLY platform categories and service offerings (zero demo businesses, users, or transactions).

INSERT INTO business_categories (id, slug, name, description, icon, display_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'artisan-textiles-fashion', 'Apparel, Textiles & Craft', 'Independent fashion studios, artisans, weavers, and boutique makers', 'Shirt', 1),
  ('c1000000-0000-0000-0000-000000000002', 'home-decor-handicrafts', 'Home Decor & Handicrafts', 'Furniture, ceramics, woodwork, sustainable goods, and handmade decor', 'Hammer', 2),
  ('c1000000-0000-0000-0000-000000000003', 'food-beverage-agro', 'Food, Specialty Coffee & Produce', 'Roasters, bakeries, organic farms, and specialty food producers', 'Coffee', 3),
  ('c1000000-0000-0000-0000-000000000004', 'hospitality-stays', 'Hospitality, Stays & Tourism', 'Boutique hotels, homestays, tour operators, and cultural experiences', 'Home', 4),
  ('c1000000-0000-0000-0000-000000000005', 'retail-lifestyle', 'Retail & Lifestyle Stores', 'Independent shops, bookstores, wellness stores, and gift boutiques', 'ShoppingBag', 5),
  ('c1000000-0000-0000-0000-000000000006', 'health-wellness', 'Health, Beauty & Wellness', 'Salons, fitness studios, clinics, and holistic wellness practices', 'Heart', 6),
  ('c1000000-0000-0000-0000-000000000007', 'professional-services', 'Professional & Local Services', 'Consultants, repair studios, education, and local trade services', 'Briefcase', 7)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO service_categories (id, slug, title, short_description, detailed_scope, estimated_starting_price, typical_timeline, icon) VALUES
  ('s1000000-0000-0000-0000-000000000001', 'website-storefront', 'Modern Digital Storefront & Website', 'Custom responsive mobile-first business web presence with product catalogue and direct messaging.', 'Includes homepage, about, catalogue, enquiry form, QR integration, SEO metadata and maps listing.', 99.00, '5 to 7 days', 'Globe'),
  ('s1000000-0000-0000-0000-000000000002', 'brand-logo-identity', 'Brand Logo & Visual Identity', 'Professional brand identity package tailored to your business story and market appeal.', 'Primary logo, monogram, color palette, typography guidelines, business card design, and social avatar.', 59.00, '3 to 5 days', 'Palette'),
  ('s1000000-0000-0000-0000-000000000003', 'product-photography', 'Product Photography & Visual Direction', 'High-resolution catalogue photos of your products or space with clean framing.', 'Up to 25 products, color correction, clean crops, lifestyle shots, and web-optimized formats.', 79.00, '3 to 4 days', 'Camera'),
  ('s1000000-0000-0000-0000-000000000004', 'social-media-growth', 'Social Media Setup & Launch Pack', 'Establish your social presence with 12 branded templates and profile optimization.', 'Profile banner, bio copy, 12 ready-to-post graphics, content calendar, and audience growth guide.', 69.00, '4 to 6 days', 'Share2'),
  ('s1000000-0000-0000-0000-000000000005', 'digital-catalogue', 'Interactive Digital Catalogue', 'Structured mobile & PDF catalogue designed for fast sharing with customer enquiries.', 'Up to 30 items with clear pricing, high-res images, SKUs and instant enquiry links.', 49.00, '2 to 3 days', 'BookOpen'),
  ('s1000000-0000-0000-0000-000000000006', 'seo-google-maps', 'Local Search & Maps Optimization', 'Improve visibility in local search and map results for customers in your city.', 'Business profile optimization, photo uploads, geo-tagging, keywords, and review QR cards.', 39.00, '3 to 4 days', 'MapPin')
ON CONFLICT (slug) DO NOTHING;
