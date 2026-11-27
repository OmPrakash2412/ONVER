-- ONVER Global Platform Expansion Migration
-- Adds ISO country, dynamic administrative region, locality, ISO-4217 currency, and timezone support.

-- 1. Businesses: global location & currency
ALTER TABLE public.businesses
  ADD COLUMN IF NOT EXISTS country_code TEXT NOT NULL DEFAULT 'IN',
  ADD COLUMN IF NOT EXISTS country_name TEXT NOT NULL DEFAULT 'India',
  ADD COLUMN IF NOT EXISTS locality TEXT,
  ADD COLUMN IF NOT EXISTS currency_code TEXT NOT NULL DEFAULT 'USD',
  ADD COLUMN IF NOT EXISTS timezone TEXT NOT NULL DEFAULT 'UTC';

-- Allow state to be NULL for countries without state/province subdivisions
ALTER TABLE public.businesses
  ALTER COLUMN state DROP NOT NULL,
  ALTER COLUMN state DROP DEFAULT;

CREATE INDEX IF NOT EXISTS idx_businesses_country_code ON public.businesses(country_code);
CREATE INDEX IF NOT EXISTS idx_businesses_country_name ON public.businesses(country_name);
CREATE INDEX IF NOT EXISTS idx_businesses_state ON public.businesses(state);

-- 2. Student / Freelancer Profiles: global professionals (not restricted to Indian students)
ALTER TABLE public.student_profiles
  ADD COLUMN IF NOT EXISTS full_name TEXT,
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS country_code TEXT,
  ADD COLUMN IF NOT EXISTS country_name TEXT,
  ADD COLUMN IF NOT EXISTS state TEXT,
  ADD COLUMN IF NOT EXISTS city TEXT,
  ADD COLUMN IF NOT EXISTS languages TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS services_offered TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS avatar_url TEXT,
  ADD COLUMN IF NOT EXISTS portfolio_images TEXT[] DEFAULT '{}';

ALTER TABLE public.student_profiles
  ALTER COLUMN college_institution DROP NOT NULL,
  ALTER COLUMN course DROP NOT NULL;

CREATE INDEX IF NOT EXISTS idx_student_profiles_country ON public.student_profiles(country_code);

-- 3. Projects & Transactions: ISO 4217 currency support
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS currency_code TEXT NOT NULL DEFAULT 'USD';

ALTER TABLE public.transactions
  ADD COLUMN IF NOT EXISTS currency_code TEXT NOT NULL DEFAULT 'USD';

ALTER TABLE public.catalogue_items
  ADD COLUMN IF NOT EXISTS currency_code TEXT NOT NULL DEFAULT 'USD';
