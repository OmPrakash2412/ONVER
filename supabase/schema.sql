-- ONVER Digital Business Platform Database Schema
-- PostgreSQL / Supabase Migration

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ENUMS & DOMAINS
CREATE TYPE user_role AS ENUM ('business_owner', 'student_partner', 'admin');
CREATE TYPE business_status AS ENUM ('draft', 'submitted', 'under_review', 'approved', 'rejected', 'suspended');
CREATE TYPE student_verification_status AS ENUM ('unverified', 'submitted', 'under_review', 'verified', 'rejected');
CREATE TYPE project_status AS ENUM (
  'requested', 'under_review', 'quoted', 'awaiting_approval', 
  'assigned', 'in_progress', 'submitted', 'revision_requested', 
  'approved', 'completed', 'cancelled', 'disputed'
);
CREATE TYPE application_status AS ENUM ('pending', 'shortlisted', 'accepted', 'rejected', 'withdrawn');
CREATE TYPE milestone_status AS ENUM ('pending', 'in_progress', 'submitted', 'approved', 'completed');
CREATE TYPE transaction_status AS ENUM ('pending', 'initiated', 'paid', 'failed', 'refund_requested', 'refunded', 'partially_refunded', 'disputed');
CREATE TYPE enquiry_status AS ENUM ('new', 'contacted', 'resolved', 'archived');
CREATE TYPE dispute_status AS ENUM ('open', 'under_review', 'awaiting_response', 'resolved', 'closed');

-- 2. USERS & PROFILES
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE, -- Supabase auth.users reference when connected
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT,
  role user_role NOT NULL DEFAULT 'business_owner',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. BUSINESS CATEGORIES
CREATE TABLE IF NOT EXISTS business_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. BUSINESSES
CREATE TABLE IF NOT EXISTS businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  category_id UUID REFERENCES business_categories(id),
  subcategory TEXT,
  email TEXT,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  website TEXT,
  address_line TEXT,
  state TEXT NOT NULL DEFAULT 'Assam',
  district TEXT,
  city TEXT NOT NULL,
  pincode TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  logo_url TEXT,
  cover_url TEXT,
  status business_status NOT NULL DEFAULT 'draft',
  rejection_reason TEXT,
  approved_at TIMESTAMPTZ,
  is_featured BOOLEAN DEFAULT FALSE,
  profile_completion_pct INT DEFAULT 20,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. BUSINESS IMAGES & MEDIA
CREATE TABLE IF NOT EXISTS business_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. BUSINESS HOURS
CREATE TABLE IF NOT EXISTS business_hours (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Sunday
  opens_at TIME,
  closes_at TIME,
  is_closed BOOLEAN DEFAULT FALSE
);

-- 7. BUSINESS SOCIAL LINKS
CREATE TABLE IF NOT EXISTS business_social_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  url TEXT NOT NULL
);

-- 8. CATALOGUE ITEMS (PRODUCTS / SERVICES)
CREATE TABLE IF NOT EXISTS catalogue_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  item_type TEXT DEFAULT 'product', -- 'product' or 'service'
  price NUMERIC(10,2),
  is_price_on_request BOOLEAN DEFAULT FALSE,
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. STUDENT PROFILES & VERIFICATION
CREATE TABLE IF NOT EXISTS student_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  college_institution TEXT NOT NULL,
  course TEXT NOT NULL,
  academic_year TEXT,
  bio TEXT,
  portfolio_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  skills TEXT[] DEFAULT '{}',
  experience_summary TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  verification_status student_verification_status NOT NULL DEFAULT 'unverified',
  verification_doc_url TEXT,
  verified_at TIMESTAMPTZ,
  rating NUMERIC(3,2) DEFAULT 5.0,
  total_completed_projects INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. SERVICE CATEGORIES
CREATE TABLE IF NOT EXISTS service_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT,
  detailed_scope TEXT,
  estimated_starting_price NUMERIC(10,2),
  typical_timeline TEXT,
  icon TEXT,
  is_active BOOLEAN DEFAULT TRUE
);

-- 11. SERVICE REQUESTS & PROJECTS
CREATE TABLE IF NOT EXISTS service_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  service_category_id UUID REFERENCES service_categories(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  required_deliverables TEXT,
  budget NUMERIC(10,2),
  deadline DATE,
  reference_files TEXT[] DEFAULT '{}',
  status project_status NOT NULL DEFAULT 'requested',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  request_id UUID REFERENCES service_requests(id) ON DELETE SET NULL,
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  assigned_student_id UUID REFERENCES student_profiles(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status project_status NOT NULL DEFAULT 'assigned',
  agreed_price NUMERIC(10,2) NOT NULL,
  commission_pct NUMERIC(5,2) NOT NULL DEFAULT 10.00,
  student_share NUMERIC(10,2) NOT NULL,
  platform_fee NUMERIC(10,2) NOT NULL,
  start_date TIMESTAMPTZ,
  target_completion_date DATE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. PROJECT APPLICATIONS
CREATE TABLE IF NOT EXISTS project_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES student_profiles(id) ON DELETE CASCADE,
  proposal TEXT NOT NULL,
  estimated_days INT,
  proposed_amount NUMERIC(10,2),
  status application_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. QUOTATIONS
CREATE TABLE IF NOT EXISTS quotations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  scope_summary TEXT NOT NULL,
  deliverables TEXT[] DEFAULT '{}',
  total_price NUMERIC(10,2) NOT NULL,
  timeline_days INT NOT NULL,
  revision_limit INT DEFAULT 3,
  terms TEXT,
  is_accepted_by_business BOOLEAN DEFAULT FALSE,
  accepted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. PROJECT MILESTONES
CREATE TABLE IF NOT EXISTS project_milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  due_date DATE,
  amount NUMERIC(10,2),
  status milestone_status NOT NULL DEFAULT 'pending',
  deliverables TEXT,
  display_order INT DEFAULT 1,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. PROJECT DELIVERABLES & REVISIONS
CREATE TABLE IF NOT EXISTS deliverables (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  milestone_id UUID REFERENCES project_milestones(id) ON DELETE SET NULL,
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT,
  external_url TEXT,
  is_approved BOOLEAN DEFAULT FALSE,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS revision_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  deliverable_id UUID REFERENCES deliverables(id) ON DELETE CASCADE,
  feedback TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending', 'addressed'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. PROJECT MESSAGES
CREATE TABLE IF NOT EXISTS project_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES user_profiles(id),
  sender_role user_role NOT NULL,
  message TEXT NOT NULL,
  attachment_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. FINANCIAL TRANSACTIONS & COMMISSION LEDGER (10% MODEL)
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES businesses(id),
  student_id UUID REFERENCES student_profiles(id),
  gross_amount NUMERIC(10,2) NOT NULL,
  commission_percentage NUMERIC(5,2) NOT NULL DEFAULT 10.00,
  commission_amount NUMERIC(10,2) NOT NULL,
  student_gross_share NUMERIC(10,2) NOT NULL,
  payment_provider TEXT DEFAULT 'sandbox_provider',
  provider_reference TEXT,
  status transaction_status NOT NULL DEFAULT 'paid',
  settlement_status TEXT DEFAULT 'settled',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. CUSTOMER ENQUIRIES
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  message TEXT NOT NULL,
  item_id UUID REFERENCES catalogue_items(id) ON DELETE SET NULL,
  status enquiry_status NOT NULL DEFAULT 'new',
  source TEXT DEFAULT 'website', -- 'website' or 'qr_scan'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. DIGITAL BUSINESS QR IDENTITIES & SCAN EVENTS
CREATE TABLE IF NOT EXISTS qr_identities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID UNIQUE NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  qr_code_svg TEXT,
  qr_code_png_url TEXT,
  target_url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  total_scans INT DEFAULT 0,
  last_scanned_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS qr_scan_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  scanned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  user_agent TEXT,
  referrer TEXT,
  ip_hash TEXT -- privacy-preserving hash
);

-- 20. DISPUTES
CREATE TABLE IF NOT EXISTS disputes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  raised_by_id UUID NOT NULL REFERENCES user_profiles(id),
  reason TEXT NOT NULL,
  evidence TEXT,
  status dispute_status NOT NULL DEFAULT 'open',
  admin_resolution_notes TEXT,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 21. REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES businesses(id),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  is_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 22. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  link TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 23. ADMIN AUDIT LOGS
CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES user_profiles(id),
  action TEXT NOT NULL,
  target_entity TEXT NOT NULL,
  target_id UUID,
  details JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_businesses_slug ON businesses(slug);
CREATE INDEX IF NOT EXISTS idx_businesses_status ON businesses(status);
CREATE INDEX IF NOT EXISTS idx_businesses_category ON businesses(category_id);
CREATE INDEX IF NOT EXISTS idx_businesses_city ON businesses(city);
CREATE INDEX IF NOT EXISTS idx_catalogue_business ON catalogue_items(business_id);
CREATE INDEX IF NOT EXISTS idx_projects_business ON projects(business_id);
CREATE INDEX IF NOT EXISTS idx_projects_student ON projects(assigned_student_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_business ON enquiries(business_id);
CREATE INDEX IF NOT EXISTS idx_qr_business ON qr_identities(business_id);


-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Helper function to check if the current authenticated user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE user_id = auth.uid() AND role = 'admin'
  );
$$;

-- Enable RLS across all sensitive tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalogue_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE revision_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE qr_identities ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- User Profiles: users read/update own profile; admins read all
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- Businesses: public reads approved businesses; owners manage own; admins manage all
CREATE POLICY "Public can view approved businesses" ON businesses
  FOR SELECT USING (status = 'approved' OR owner_id IN (SELECT id FROM user_profiles WHERE user_id = auth.uid()) OR public.is_admin());
CREATE POLICY "Owners can insert own business" ON businesses
  FOR INSERT WITH CHECK (owner_id IN (SELECT id FROM user_profiles WHERE user_id = auth.uid()));
CREATE POLICY "Owners and admins can update business" ON businesses
  FOR UPDATE USING (owner_id IN (SELECT id FROM user_profiles WHERE user_id = auth.uid()) OR public.is_admin());

-- Catalogue Items: public reads items for approved businesses; owners manage own
CREATE POLICY "Public can view approved business catalogue" ON catalogue_items
  FOR SELECT USING (
    business_id IN (SELECT id FROM businesses WHERE status = 'approved')
    OR business_id IN (SELECT b.id FROM businesses b JOIN user_profiles u ON b.owner_id = u.id WHERE u.user_id = auth.uid())
    OR public.is_admin()
  );
CREATE POLICY "Business owners can manage own catalogue" ON catalogue_items
  FOR ALL USING (
    business_id IN (SELECT b.id FROM businesses b JOIN user_profiles u ON b.owner_id = u.id WHERE u.user_id = auth.uid())
    OR public.is_admin()
  );

-- Student Profiles: public reads verified students; students manage own; admins manage all
CREATE POLICY "View verified or own student profile" ON student_profiles
  FOR SELECT USING (
    verification_status = 'verified'
    OR user_id IN (SELECT id FROM user_profiles WHERE user_id = auth.uid())
    OR public.is_admin()
  );
CREATE POLICY "Students manage own profile" ON student_profiles
  FOR ALL USING (
    user_id IN (SELECT id FROM user_profiles WHERE user_id = auth.uid())
    OR public.is_admin()
  );

-- Projects: visible to owning business, assigned student, or admin
CREATE POLICY "Project participants and admin can view" ON projects
  FOR SELECT USING (
    business_id IN (SELECT b.id FROM businesses b JOIN user_profiles u ON b.owner_id = u.id WHERE u.user_id = auth.uid())
    OR assigned_student_id IN (SELECT s.id FROM student_profiles s JOIN user_profiles u ON s.user_id = u.id WHERE u.user_id = auth.uid())
    OR public.is_admin()
  );
CREATE POLICY "Admin manages projects" ON projects
  FOR ALL USING (public.is_admin());

-- Deliverables: project participants & admin can view; assigned student can insert
CREATE POLICY "Deliverable participants can view" ON deliverables
  FOR SELECT USING (
    project_id IN (
      SELECT p.id FROM projects p
      LEFT JOIN businesses b ON p.business_id = b.id
      LEFT JOIN student_profiles s ON p.assigned_student_id = s.id
      JOIN user_profiles u ON (b.owner_id = u.id OR s.user_id = u.id)
      WHERE u.user_id = auth.uid()
    )
    OR public.is_admin()
  );
CREATE POLICY "Assigned student can submit deliverables" ON deliverables
  FOR INSERT WITH CHECK (
    student_id IN (SELECT s.id FROM student_profiles s JOIN user_profiles u ON s.user_id = u.id WHERE u.user_id = auth.uid())
  );

-- Transactions: visible to owning business, assigned student, and admin; writes admin-only
CREATE POLICY "Transaction participants can view" ON transactions
  FOR SELECT USING (
    business_id IN (SELECT b.id FROM businesses b JOIN user_profiles u ON b.owner_id = u.id WHERE u.user_id = auth.uid())
    OR student_id IN (SELECT s.id FROM student_profiles s JOIN user_profiles u ON s.user_id = u.id WHERE u.user_id = auth.uid())
    OR public.is_admin()
  );
CREATE POLICY "Only admin writes transactions" ON transactions
  FOR ALL USING (public.is_admin());

-- Enquiries: anyone can submit enquiry to an approved business; only business owner & admin can read
CREATE POLICY "Public can submit enquiries" ON enquiries
  FOR INSERT WITH CHECK (
    business_id IN (SELECT id FROM businesses WHERE status = 'approved')
  );
CREATE POLICY "Business owners read own enquiries" ON enquiries
  FOR SELECT USING (
    business_id IN (SELECT b.id FROM businesses b JOIN user_profiles u ON b.owner_id = u.id WHERE u.user_id = auth.uid())
    OR public.is_admin()
  );

-- Admin Audit Logs: strictly admin-only
CREATE POLICY "Admin audit logs restricted to admin" ON admin_audit_logs
  FOR ALL USING (public.is_admin());
