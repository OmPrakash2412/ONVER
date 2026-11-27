-- ONVER Safe Demo & Placeholder Data Cleanup Script
-- Run inside a transaction to remove pre-seeded/demo records without touching real user accounts.

BEGIN;

-- 1. Remove demo QR scan events & QR identities
DELETE FROM public.qr_scan_events
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.qr_identities
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

-- 2. Remove demo disputes, reviews, enquiries, transactions
DELETE FROM public.disputes
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.reviews
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.enquiries
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.transactions
WHERE provider_reference LIKE 'ONV-SANDBOX-TXN-%'
   OR business_id IN (
     SELECT id FROM public.businesses
     WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
   );

-- 3. Remove demo project workflow records
DELETE FROM public.project_messages
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.revision_requests
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.deliverables
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.project_milestones
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.quotations
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.project_applications
WHERE project_id IN (
  SELECT p.id FROM public.projects p
  JOIN public.businesses b ON p.business_id = b.id
  WHERE b.slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.projects
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.service_requests
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

-- 4. Remove demo catalogue & business sub-records
DELETE FROM public.catalogue_items
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.business_social_links
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.business_hours
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

DELETE FROM public.business_images
WHERE business_id IN (
  SELECT id FROM public.businesses
  WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas')
);

-- 5. Remove demo businesses & demo student/user profiles (never delete real auth-backed users)
DELETE FROM public.businesses
WHERE slug IN ('majuli-heritage-weaves', 'dzongu-organic-haven', 'shillong-pine-bamboo-studio', 'kaziranga-estate-teas');

DELETE FROM public.student_profiles
WHERE user_id IN (
  SELECT id FROM public.user_profiles
  WHERE email IN ('ananya.cse@tezu.ac.in', 'mukul.des@iitg.ac.in', 'deborah@majuliweaves.in', 'tsering@dzonguorganics.in')
);

DELETE FROM public.user_profiles
WHERE user_id IS NULL
  AND email IN ('ananya.cse@tezu.ac.in', 'mukul.des@iitg.ac.in', 'deborah@majuliweaves.in', 'tsering@dzonguorganics.in');

COMMIT;
