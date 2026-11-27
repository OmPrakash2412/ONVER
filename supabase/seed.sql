-- Seed Data for ONVER Digital Business Platform
-- High-fidelity North-East India local businesses, students, and marketplace records

-- Business Categories
INSERT INTO business_categories (id, slug, name, description, icon, display_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'handloom-textiles', 'Handloom & Traditional Textiles', 'Authentic Muga, Eri, Pat silk and tribal weave traditions', 'Shirt', 1),
  ('c1000000-0000-0000-0000-000000000002', 'handicrafts-bamboo', 'Bamboo & Cane Handicrafts', 'Sustainable eco-crafts, cane furniture, and artisan baskets', 'Hammer', 2),
  ('c1000000-0000-0000-0000-000000000003', 'tea-organic-produce', 'Organic Tea & Agro Produce', 'Single-estate organic teas, Ghost Pepper, turmeric and spices', 'Leaf', 3),
  ('c1000000-0000-0000-0000-000000000004', 'tourism-homestays', 'Eco-Tourism & Homestays', 'Immersive river-island stays, hill retreats and cultural trails', 'Home', 4),
  ('c1000000-0000-0000-0000-000000000005', 'food-regional-dining', 'Regional Dining & Cafes', 'Ethnic culinary joints, artisanal bakeries and local roasters', 'Coffee', 5),
  ('c1000000-0000-0000-0000-000000000006', 'retail-boutiques', 'Apparel & Lifestyle Boutiques', 'Local designer fashion, handcrafted jewelry and accessories', 'ShoppingBag', 6),
  ('c1000000-0000-0000-0000-000000000007', 'local-services', 'Professional & Event Services', 'Photography, event decor, wellness, and trade crafts', 'Briefcase', 7)
ON CONFLICT (slug) DO NOTHING;

-- Service Categories (ONVER Transformation Offerings)
INSERT INTO service_categories (id, slug, title, short_description, detailed_scope, estimated_starting_price, typical_timeline, icon) VALUES
  ('s1000000-0000-0000-0000-000000000001', 'website-storefront', 'Modern Digital Storefront & Website', 'Custom responsive mobile-first business web presence with product catalogue and WhatsApp ordering.', 'Includes homepage, about, catalogue, contact form, QR integration, SEO metadata and Google Maps registration.', 4500.00, '5 to 7 days', 'Globe'),
  ('s1000000-0000-0000-0000-000000000002', 'brand-logo-identity', 'Brand Logo & Visual Identity', 'Professional brand identity package tailored to your heritage and market appeal.', 'Primary logo, monogram, color palette, typography guidelines, visiting card design, and social media display avatar.', 2500.00, '3 to 5 days', 'Palette'),
  ('s1000000-0000-0000-0000-000000000003', 'product-photography', 'Product Photography & Shoot Direction', 'High-resolution catalogue photos of your artisan craft or dishes with clean backgrounds.', 'Up to 25 products, color correction, standard white-background crop, lifestyle angle shot, and compressed web formats.', 3500.00, '3 to 4 days', 'Camera'),
  ('s1000000-0000-0000-0000-000000000004', 'social-media-growth', 'Social Media Setup & Launch Pack', 'Establish your Instagram and Facebook presence with 12 branded templates and bio optimization.', 'Profile banner, bio copy, 12 ready-to-post graphics, hashtag strategy, and regional festival greetings.', 3000.00, '4 to 6 days', 'Share2'),
  ('s1000000-0000-0000-0000-000000000005', 'digital-catalogue', 'Interactive Digital WhatsApp Catalogue', 'Structured PDF and web catalogue designed for quick forwarding to customer enquiries.', 'Up to 30 items with clear pricing, high-res images, product codes and one-tap WhatsApp buy buttons.', 2000.00, '2 to 3 days', 'BookOpen'),
  ('s1000000-0000-0000-0000-000000000006', 'seo-google-maps', 'Google Business & Maps Optimization', 'Put your business at the top of local searches in your town or district.', 'Google Business Profile verification assistance, photo uploads, geo-tagging, keywords, and review capture cards.', 1800.00, '3 to 4 days', 'MapPin')
ON CONFLICT (slug) DO NOTHING;
