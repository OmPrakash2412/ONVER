# ONVER — Digital Business Platform

> **Tagline:** ONE STEP TOWARDS DIGITAL WORLD  
> **Core Brand Message:** *"A Digital Identity for Every Business."*  
> **Founder:** Om Prakash  
> **Geographic Focus:** Initially North-East India (Assam, Meghalaya, Sikkim, Nagaland, Arunachal Pradesh, Manipur, Mizoram, Tripura), scalable across India.

---

## 1. Executive Summary

**ONVER** is a modern, identity-driven, managed digital transformation platform built to help local businesses establish, manage, and scale their digital presence while connecting them with student digital professionals from regional universities who deliver affordable, high-quality digital services.

Rather than being a generic freelance marketplace or template website builder, ONVER offers **managed digital transformation**. The platform ensures end-to-end quality supervision: from onboarding and verification, to formal quotations, milestone tracking, deliverable review, and instant QR-powered physical-to-digital footfall conversion.

---

## 2. Core Pillars & Architecture

```
                    ┌────────────────────────────────────────────────────────┐
                    │                      ONVER PLATFORM                    │
                    └────────────────────────────────────────────────────────┘
                                               │
         ┌─────────────────────────┬───────────┴───────────┬─────────────────────────┐
         ▼                         ▼                       ▼                         ▼
┌──────────────────┐      ┌──────────────────┐    ┌──────────────────┐      ┌──────────────────┐
│  PUBLIC NETWORK  │      │  BUSINESS OWNER  │    │  STUDENT TALENT  │      │  ADMIN PLATFORM  │
│                  │      │      PORTAL      │    │    WORKSPACE     │      │   SUPERVISION    │
├──────────────────┤      ├──────────────────┤    ├──────────────────┤      ├──────────────────┤
│• Directory       │      │• 7-Step Onboard  │    │• Vetted Profile  │      │• Review & Verify │
│• Storefront /b/  │      │• Catalogue CRUD  │    │• Active Projects │      │• Student Match   │
│• Enquiries       │      │• QR Standee Desk │    │• Deliverables    │      │• Formal Quotes   │
│• Regional Hubs   │      │• Service Request │    │• Earnings Ledger │      │• 10% Ledger      │
│• QR Scan Tracker │      │• Deliverable Rev │    │• Direct Messages │      │• Dispute Bureau  │
└──────────────────┘      └──────────────────┘    └──────────────────┘      └──────────────────┘
```

### Key Modules:
1. **Public Discovery Directory (`/explore`)**: Filter verified North-East businesses by Category, State (Assam, Meghalaya, Sikkim, etc.), and keyword.
2. **Mobile-First Digital Storefront (`/b/[slug]`)**: Dedicated slug for every approved enterprise featuring product/service catalogue, direct WhatsApp ordering, phone contact, directions, and live enquiry dispatch.
3. **Digital Business QR Identity (`/b/[slug]?src=qr`)**: Generates an official QR code and printable A5 counter standee artwork for retail desks, tracking footfall scans in real-time.
4. **Business Owner Portal (`/dashboard/business`)**: Manage business profile, catalogue items, service requests, quotations, deliverables review, customer enquiries inbox, and AI Content Assistant.
5. **Student Partner Portal (`/dashboard/student`)**: Browse open local requests, submit project milestones, communicate with business clients, and track earnings.
6. **Platform Admin Portal (`/admin`)**: Verify businesses and student profiles, assign student digital professionals, monitor milestones, supervise transactions, and audit the 10% platform commission ledger.
7. **AI Content Assistant & Voice Onboarding**: Generates business bios, product descriptions, FAQs, and social captions; supports voice onboarding in regional languages (Assamese, Bengali, Hindi, English).

---

## 3. Financial Model: The 10% Marketplace Split

ONVER implements a fair, transparent **10% platform fee**:
- **Illustrative Service:** Business requests a ₹10,000 project.
- **Student Partner Gross Share:** **₹9,000 (90%)**
- **ONVER Platform Fee:** **₹1,000 (10%)**
- Every transaction is recorded in the platform's audit ledger (`transactions` table) with clear provider references and settlement timestamps.

---

## 4. Technical Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5.7 (strict typing)
- **Styling & UI:** Tailwind CSS, Lucide React Icons
- **Brand Palette:**
  - Deep Navy: `#123B5D`
  - ONVER Blue: `#2563EB`
  - Crisp Surfaces: `#FFFFFF`, `#F8FAFC`, `#EFF6FF`
  - Slate Gray: `#64748B`
  - Dark Typography: `#111827`
- **Database & Storage:** PostgreSQL schema via Supabase (`supabase/schema.sql` and `supabase/seed.sql`) + resilient reactive client data store for zero-config local testing.
- **QR Code Engine:** `qrcode` vector SVG generation.
- **AI Engine:** Google Gemini Interactions / local contextual fallback.

---

## 5. Getting Started Locally

### Prerequisites
- Node.js 18+ or 20+
- npm or pnpm

### Installation
```bash
# 1. Clone or navigate to the repository
cd ONVER

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional for live Supabase/Gemini)
cp .env.example .env.local

# 4. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 6. How to Test Roles with the Evaluator Bar

The platform includes a sticky top **Evaluator / Founder Bar** that allows testing all 3 core roles instantly without re-logging in:
- **Business Owner:** Majuli Heritage Weaves (Deborah Saikia) — view live catalogue, enquiries, QR standee, and project reviews.
- **Student Partner:** Ananya Baruah (Tezpur University) — view active milestones, deliverable submissions, and ₹27,000 earnings ledger.
- **Platform Admin:** Om Prakash (Founder) — approve pending businesses (e.g. Kaziranga Estate Teas), verify students, and audit 10% commission records.
- **Public Visitor:** Explore businesses, test the QR standee scan simulation (`/b/majuli-heritage-weaves?src=qr`), and submit customer enquiries.

---

## 7. Database Migration to Supabase

The complete SQL schema and realistic seed data are included:
- `supabase/schema.sql`: 30+ tables with UUID primary keys, foreign constraints, enums, performance indexes, and audit logs.
- `supabase/seed.sql`: Initial North-East business categories, services, and demo records.

To apply to your live Supabase project:
1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in the Supabase Dashboard.
3. Paste the contents of `supabase/schema.sql` and click **Run**.
4. Paste the contents of `supabase/seed.sql` and click **Run**.
5. Copy your project URL and Anon Key into `.env.local`.

---

## 8. Verified North-East India Demo Enterprises

- **Majuli Heritage Weaves** (Kamalabari, Majuli, Assam) — Pure Golden Muga and Eri Ahimsa silk.
- **Dzongu Organic Haven** (Upper Dzongu, North Sikkim) — Smoked Large Cardamom & Himalayan wild honey.
- **Shillong Pine & Bamboo Studio** (Shillong, Meghalaya) — Minimalist cane furniture & pendant lamps.
- **Hornbill Cliff Eco-Homestay** (Kigwema, Kohima, Nagaland) — Traditional Angami hospitality.
- **Kaziranga Estate Organic Teas** (Golaghat, Assam) — Bio-dynamic orthodox black and green teas (under admin review).

---

## 9. Roadmap

- [x] Phase 1: Core MVP (Storefronts, Guided Onboarding, Role Auth, Quotations, Milestones, Deliverables, 10% Commission Ledger, Admin Hub).
- [x] Phase 2: Public Business Directory, Digital QR Identity Standees, Customer Enquiries Inbox, Regional Filters.
- [x] Phase 3: AI Business Content Assistant, Regional Voice Onboarding (Assamese, Bengali, Hindi).
- [ ] Phase 4: Direct payment gateway integration (compliant marketplace settlement for India), multi-vendor shipping logistics, and pan-India regional expansion.

---

*ONVER — ONE STEP TOWARDS DIGITAL WORLD.*  
*Crafted for regional enterprise resilience and student empowerment.*
