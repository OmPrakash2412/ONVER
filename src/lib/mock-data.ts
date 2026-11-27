import {
  Business,
  BusinessCategory,
  CatalogueItem,
  StudentProfile,
  ServiceCategory,
  Project,
  Transaction,
  CustomerEnquiry,
  Dispute,
  UserProfile,
} from '@/types';

/**
 * Clean reference taxonomy only — zero demo businesses, fake users,
 * sample projects, or placeholder transactions.
 */
export const INITIAL_USERS: UserProfile[] = [];

export const INITIAL_CATEGORIES: BusinessCategory[] = [
  {
    id: 'cat-1',
    slug: 'apparel-textiles-craft',
    name: 'Apparel, Textiles & Craft',
    description: 'Independent fashion studios, artisans, weavers, and boutique makers.',
    icon: 'Shirt',
    displayOrder: 1,
  },
  {
    id: 'cat-2',
    slug: 'home-decor-handicrafts',
    name: 'Home Decor & Handicrafts',
    description: 'Furniture, ceramics, woodwork, sustainable goods, and handmade decor.',
    icon: 'Hammer',
    displayOrder: 2,
  },
  {
    id: 'cat-3',
    slug: 'food-beverage-agro',
    name: 'Food, Specialty Coffee & Produce',
    description: 'Roasters, bakeries, organic farms, and specialty food producers.',
    icon: 'Leaf',
    displayOrder: 3,
  },
  {
    id: 'cat-4',
    slug: 'hospitality-stays-tourism',
    name: 'Hospitality, Stays & Tourism',
    description: 'Boutique hotels, homestays, tour operators, and cultural experiences.',
    icon: 'Home',
    displayOrder: 4,
  },
  {
    id: 'cat-5',
    slug: 'retail-lifestyle-stores',
    name: 'Retail & Lifestyle Stores',
    description: 'Independent shops, bookstores, wellness stores, and gift boutiques.',
    icon: 'ShoppingBag',
    displayOrder: 5,
  },
  {
    id: 'cat-6',
    slug: 'health-beauty-wellness',
    name: 'Health, Beauty & Wellness',
    description: 'Salons, fitness studios, clinics, and holistic wellness practices.',
    icon: 'Heart',
    displayOrder: 6,
  },
  {
    id: 'cat-7',
    slug: 'professional-local-services',
    name: 'Professional & Local Services',
    description: 'Consultants, repair studios, education, and local trade services.',
    icon: 'Briefcase',
    displayOrder: 7,
  },
];

export const INITIAL_SERVICES: ServiceCategory[] = [
  {
    id: 'srv-1',
    slug: 'website-storefront',
    title: 'Modern Digital Storefront & Website',
    shortDescription: 'Custom responsive mobile-first business web presence with product catalogue and direct messaging.',
    detailedScope: 'Includes homepage, about, catalogue, enquiry form, QR integration, SEO metadata and maps listing.',
    estimatedStartingPrice: 99,
    typicalTimeline: '5–7 days',
    icon: 'Globe',
  },
  {
    id: 'srv-2',
    slug: 'brand-logo-identity',
    title: 'Brand Logo & Visual Identity',
    shortDescription: 'Professional brand identity package tailored to your business story and market appeal.',
    detailedScope: 'Primary logo, monogram, color palette, typography guidelines, business card design, and social avatar.',
    estimatedStartingPrice: 59,
    typicalTimeline: '3–5 days',
    icon: 'Palette',
  },
  {
    id: 'srv-3',
    slug: 'product-photography',
    title: 'Product Photography & Visual Direction',
    shortDescription: 'High-resolution catalogue photos of your products or space with clean framing.',
    detailedScope: 'Up to 25 products, color correction, clean crops, lifestyle shots, and web-optimized formats.',
    estimatedStartingPrice: 79,
    typicalTimeline: '3–4 days',
    icon: 'Camera',
  },
  {
    id: 'srv-4',
    slug: 'social-media-growth',
    title: 'Social Media Setup & Launch Pack',
    shortDescription: 'Establish your social presence with 12 branded templates and profile optimization.',
    detailedScope: 'Profile banner, bio copy, 12 ready-to-post graphics, content calendar, and audience growth guide.',
    estimatedStartingPrice: 69,
    typicalTimeline: '4–6 days',
    icon: 'Share2',
  },
  {
    id: 'srv-5',
    slug: 'digital-catalogue',
    title: 'Interactive Digital Catalogue',
    shortDescription: 'Structured mobile & PDF catalogue designed for fast sharing with customer enquiries.',
    detailedScope: 'Up to 30 items with clear pricing, high-res images, SKUs and instant enquiry links.',
    estimatedStartingPrice: 49,
    typicalTimeline: '2–3 days',
    icon: 'BookOpen',
  },
  {
    id: 'srv-6',
    slug: 'seo-google-maps',
    title: 'Local Search & Maps Optimization',
    shortDescription: 'Improve visibility in local search and map results for customers in your city.',
    detailedScope: 'Business profile optimization, photo uploads, geo-tagging, keywords, and review QR cards.',
    estimatedStartingPrice: 39,
    typicalTimeline: '3–4 days',
    icon: 'MapPin',
  },
];

export const INITIAL_BUSINESSES: Business[] = [];
export const INITIAL_CATALOGUE: CatalogueItem[] = [];
export const INITIAL_STUDENTS: StudentProfile[] = [];
export const INITIAL_PROJECTS: Project[] = [];
export const INITIAL_TRANSACTIONS: Transaction[] = [];
export const INITIAL_ENQUIRIES: CustomerEnquiry[] = [];
export const INITIAL_DISPUTES: Dispute[] = [];
