'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/data-store';
import { UserRole } from '@/types';
import { slugify } from '@/lib/utils';
import { VoiceOnboardingModal } from '@/components/voice/VoiceOnboardingModal';
import {
  Store,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  MapPin,
  Clock,
  Camera,
  Layers,
  Check,
  Mic,
} from 'lucide-react';

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) || 'business_owner';

  const { loginAs } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [showVoiceModal, setShowVoiceModal] = useState(false);

  // Business Onboarding Step (1 to 7)
  const [step, setStep] = useState(1);

  // Form validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!ownerName.trim()) newErrors.ownerName = 'Full name is required';
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        newErrors.email = 'Valid email address is required';
      if (!phone.trim() || !/^[+\d\s\-()]{7,15}$/.test(phone))
        newErrors.phone = 'Valid phone number is required';
      if (!password || password.length < 8)
        newErrors.password = 'Password must be at least 8 characters';
    }

    if (currentStep === 2) {
      if (!businessName.trim()) newErrors.businessName = 'Business name is required';
    }

    if (currentStep === 3) {
      if (!city.trim()) newErrors.city = 'City / Town is required';
      if (pincode && !/^\d{6}$/.test(pincode))
        newErrors.pincode = 'PIN code must be 6 digits';
      if (website && !/^https?:\/\/.+/.test(website))
        newErrors.website = 'Website must start with http:// or https://';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep(step + 1);
  };

  // Business State
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('Handloom & Traditional Textiles');
  const [subcategory, setSubcategory] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');

  const [state, setState] = useState('Assam');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [website, setWebsite] = useState('');

  const [logoUrl, setLogoUrl] = useState('https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&auto=format&fit=crop&q=80');
  const [coverUrl, setCoverUrl] = useState('https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80');

  const [selectedGoals, setSelectedGoals] = useState<string[]>(['Receive online enquiries', 'Get QR table standee']);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Modern Digital Storefront & Website']);

  // Student State
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState('');
  const [academicYear, setAcademicYear] = useState('3rd Year');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [studentBio, setStudentBio] = useState('');
  const [studentSkills, setStudentSkills] = useState<string[]>(['Website development', 'UI/UX']);

  const allSkills = [
    'Website development',
    'Frontend development',
    'Backend development',
    'UI/UX',
    'Graphic design',
    'Branding',
    'Logo design',
    'Content writing',
    'Social media',
    'Digital marketing',
    'SEO',
    'Photography',
    'Video editing',
    'E-commerce',
  ];

  const categoriesList = [
    'Handloom & Traditional Textiles',
    'Bamboo & Cane Handicrafts',
    'Organic Tea & Agro Produce',
    'Eco-Tourism & Homestays',
    'Regional Dining & Cafes',
    'Apparel & Lifestyle Boutiques',
    'Professional & Event Services',
    'Healthcare & Wellness',
    'Education & Skill Training',
    'Other Craft & Retail',
  ];

  const handleFinishBusinessOnboarding = () => {
    const slug = slugify(businessName) || `biz-${Date.now()}`;
    const newBiz = dataStore.createBusiness({
      ownerId: `u-owner-${Date.now()}`,
      slug,
      name: businessName,
      tagline: tagline || `${businessName} in ${city}, ${state}`,
      description: description || 'Local enterprise preserving authentic regional traditions.',
      category,
      subcategory,
      email,
      phone,
      whatsapp: whatsapp || phone,
      website,
      addressLine: addressLine || `${city}, ${state}`,
      state,
      district,
      city: city || 'Guwahati',
      pincode: pincode || '781001',
      logoUrl,
      coverUrl,
      images: [coverUrl],
      hours: [
        { dayOfWeek: 1, dayName: 'Monday', opensAt: '09:00', closesAt: '18:00', isClosed: false },
        { dayOfWeek: 2, dayName: 'Tuesday', opensAt: '09:00', closesAt: '18:00', isClosed: false },
        { dayOfWeek: 3, dayName: 'Wednesday', opensAt: '09:00', closesAt: '18:00', isClosed: false },
        { dayOfWeek: 4, dayName: 'Thursday', opensAt: '09:00', closesAt: '18:00', isClosed: false },
        { dayOfWeek: 5, dayName: 'Friday', opensAt: '09:00', closesAt: '18:00', isClosed: false },
        { dayOfWeek: 6, dayName: 'Saturday', opensAt: '09:00', closesAt: '18:00', isClosed: false },
        { dayOfWeek: 0, dayName: 'Sunday', isClosed: true },
      ],
      socialLinks: {
        whatsapp: whatsapp || phone,
      },
      status: 'submitted', // Under review by admin
      isFeatured: false,
      profileCompletionPct: 80,
    });

    // Auto log in as this business owner
    loginAs('business_owner', newBiz.id);
    router.push('/dashboard/business');
  };

  const handleFinishStudentOnboarding = () => {
    const newStudent = dataStore.registerStudent({
      userId: `u-student-${Date.now()}`,
      fullName: ownerName || 'New Student Partner',
      email,
      phone,
      collegeInstitution: college || 'Assam Engineering College',
      course: course || 'B.Tech Computer Science',
      academicYear,
      bio: studentBio || 'Passionate digital creator from North-East India.',
      portfolioUrl,
      githubUrl,
      skills: studentSkills,
      experienceSummary: 'Enthusiastic student partner ready to support local businesses.',
      isAvailable: true,
      verificationStatus: 'submitted', // Under review by admin
    });

    loginAs('student_partner', undefined, newStudent.id);
    router.push('/dashboard/student');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-block">
            <Logo size="md" showTagline={true} />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
            Join the ONVER Digital Ecosystem
          </h1>
          <p className="text-xs text-[#64748B]">
            Create your account and establish your digital presence or student partnership.
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => {
              setSelectedRole('business_owner');
              setStep(1);
            }}
            className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
              selectedRole === 'business_owner'
                ? 'border-[#D97706] bg-amber-50/50 shadow-soft'
                : 'border-[#E7E2D8] bg-white hover:bg-slate-50'
            }`}
          >
            <div className={`p-2 rounded-lg ${selectedRole === 'business_owner' ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-slate-600'}`}>
              <Store className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-xs text-[#1E293B]">Business Owner</p>
              <p className="text-[10px] text-[#64748B]">Register shop/craft</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('student_partner')}
            className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
              selectedRole === 'student_partner'
                ? 'border-[#D97706] bg-amber-50/50 shadow-soft'
                : 'border-[#E7E2D8] bg-white hover:bg-slate-50'
            }`}
          >
            <div className={`p-2 rounded-lg ${selectedRole === 'student_partner' ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-slate-600'}`}>
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-xs text-[#1E293B]">Student Partner</p>
              <p className="text-[10px] text-[#64748B]">Offer digital skills</p>
            </div>
          </button>
        </div>

        {/* ================= BUSINESS OWNER 7-STEP FLOW ================= */}
        {selectedRole === 'business_owner' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E7E2D8] shadow-card space-y-6">
            
            {/* Step Progress Indicator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1E293B]">
                <span>Step {step} of 7: {
                  step === 1 ? 'Account Setup' :
                  step === 2 ? 'Business Details' :
                  step === 3 ? 'Location & Contact' :
                  step === 4 ? 'Branding & Imagery' :
                  step === 5 ? 'Business Goals' :
                  step === 6 ? 'Transformation Services' :
                  'Review & Submit'
                }</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowVoiceModal(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#D97706] text-[11px] font-semibold hover:bg-amber-100 transition-all"
                  >
                    <Mic className="w-3 h-3 text-[#D97706]" />
                    <span>Voice Onboarding (অসমীয়া / বাংলা / हिन्दी)</span>
                  </button>
                  <span className="text-[#D97706]">{Math.round((step / 7) * 100)}% Completed</span>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-[#D97706] h-full transition-all duration-300"
                  style={{ width: `${(step / 7) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* STEP 1: ACCOUNT DETAILS */}
            {step === 1 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 1: Your Owner Account</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Deborah Saikia"
                      value={ownerName}
                      onChange={(e) => { setOwnerName(e.target.value); setErrors((prev) => ({ ...prev, ownerName: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.ownerName ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.ownerName && <p className="text-red-500 text-[11px] mt-0.5">{errors.ownerName}</p>}
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 94350 88712"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); setErrors((prev) => ({ ...prev, phone: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.phone ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.phone && <p className="text-red-500 text-[11px] mt-0.5">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="owner@domain.in"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.email ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.email && <p className="text-red-500 text-[11px] mt-0.5">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Password *</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setErrors((prev) => ({ ...prev, password: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.password ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.password && <p className="text-red-500 text-[11px] mt-0.5">{errors.password}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: BUSINESS DETAILS */}
            {step === 2 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 2: Basic Business Information</h3>
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Business Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Majuli Heritage Weaves"
                    value={businessName}
                    onChange={(e) => { setBusinessName(e.target.value); setErrors((prev) => ({ ...prev, businessName: '' })); }}
                    className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.businessName ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                  />
                  {errors.businessName && <p className="text-red-500 text-[11px] mt-0.5">{errors.businessName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Business Category *</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706] text-[#1E293B]"
                    >
                      {categoriesList.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Subcategory (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Pure Muga & Eri Silk"
                      value={subcategory}
                      onChange={(e) => setSubcategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">One-line Tagline</label>
                  <input
                    type="text"
                    placeholder="e.g. Authentic hand-spun Ahimsa silk from the river island of Majuli"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Description / Heritage Story</label>
                  <textarea
                    rows={3}
                    placeholder="Tell customers about your craftsmanship, materials, and mission..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: LOCATION & CONTACT */}
            {step === 3 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 3: Location and Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">State *</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                    >
                      {['Assam', 'Meghalaya', 'Sikkim', 'Nagaland', 'Arunachal Pradesh', 'Manipur', 'Mizoram', 'Tripura'].map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">District</label>
                    <input
                      type="text"
                      placeholder="e.g. Majuli"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">City / Town *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Garumur"
                      value={city}
                      onChange={(e) => { setCity(e.target.value); setErrors((prev) => ({ ...prev, city: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.city ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.city && <p className="text-red-500 text-[11px] mt-0.5">{errors.city}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Street Address</label>
                    <input
                      type="text"
                      placeholder="Ghat Road, Near Kamalabari Satra"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">PIN Code</label>
                    <input
                      type="text"
                      placeholder="785104"
                      value={pincode}
                      onChange={(e) => { setPincode(e.target.value); setErrors((prev) => ({ ...prev, pincode: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.pincode ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.pincode && <p className="text-red-500 text-[11px] mt-0.5">{errors.pincode}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">WhatsApp Business Number</label>
                    <input
                      type="tel"
                      placeholder="+91 94350 88712"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1E293B] mb-1">Website URL (Optional)</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={website}
                      onChange={(e) => { setWebsite(e.target.value); setErrors((prev) => ({ ...prev, website: '' })); }}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.website ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                    />
                    {errors.website && <p className="text-red-500 text-[11px] mt-0.5">{errors.website}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: BRANDING & PHOTOS */}
            {step === 4 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 4: Business Logo & Cover Imagery</h3>
                <p className="text-[#64748B]">You can use provided high-quality North-East imagery or input custom URLs.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 border rounded-xl space-y-2">
                    <span className="font-semibold text-[#1E293B]">Logo / Emblem URL</span>
                    <input
                      type="url"
                      value={logoUrl}
                      onChange={(e) => setLogoUrl(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#E7E2D8] text-[11px]"
                    />
                    <div className="w-16 h-16 rounded-lg overflow-hidden border">
                      <img src={logoUrl} alt="Logo preview" className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="p-3 border rounded-xl space-y-2">
                    <span className="font-semibold text-[#1E293B]">Storefront Cover Image URL</span>
                    <input
                      type="url"
                      value={coverUrl}
                      onChange={(e) => setCoverUrl(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#E7E2D8] text-[11px]"
                    />
                    <div className="h-16 rounded-lg overflow-hidden border">
                      <img src={coverUrl} alt="Cover preview" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: BUSINESS GOALS */}
            {step === 5 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 5: Business Objectives</h3>
                <p className="text-[#64748B]">What do you hope to achieve with your ONVER digital identity?</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Receive direct online customer enquiries',
                    'Get printable ONVER QR table standee',
                    'Have an interactive WhatsApp product catalogue',
                    'Expand delivery orders beyond local town',
                    'Hire student talent for branding & photography',
                    'Establish verified Google Maps presence',
                  ].map((goal) => {
                    const isSelected = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => {
                          if (isSelected) setSelectedGoals(selectedGoals.filter((g) => g !== goal));
                          else setSelectedGoals([...selectedGoals, goal]);
                        }}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                          isSelected ? 'border-[#D97706] bg-amber-50 text-[#1E293B] font-medium' : 'border-[#E7E2D8] text-slate-600'
                        }`}
                      >
                        <span>{goal}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#D97706]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 6: TRANSFORMATION SERVICES */}
            {step === 6 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 6: Digital Services Required</h3>
                <p className="text-[#64748B]">Would you like to request any student digital services immediately?</p>

                <div className="space-y-2">
                  {[
                    { name: 'Modern Digital Storefront & Website', price: '₹4,500' },
                    { name: 'Brand Logo & Visual Identity', price: '₹2,500' },
                    { name: 'Product Photography & Catalogue Shoot', price: '₹3,500' },
                    { name: 'Social Media Launch & 12 Post Pack', price: '₹3,000' },
                    { name: 'Interactive WhatsApp Product Catalogue', price: '₹2,000' },
                    { name: 'Google Business Profile & Local Search', price: '₹1,800' },
                  ].map((srv) => {
                    const isSelected = selectedServices.includes(srv.name);
                    return (
                      <button
                        key={srv.name}
                        type="button"
                        onClick={() => {
                          if (isSelected) setSelectedServices(selectedServices.filter((s) => s !== srv.name));
                          else setSelectedServices([...selectedServices, srv.name]);
                        }}
                        className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                          isSelected ? 'border-[#D97706] bg-amber-50 text-[#1E293B] font-medium' : 'border-[#E7E2D8] text-slate-600'
                        }`}
                      >
                        <span>{srv.name}</span>
                        <span className="font-bold text-[#D97706]">{srv.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 7: REVIEW & SUBMIT */}
            {step === 7 && (
              <div className="space-y-4 text-xs animate-in fade-in">
                <h3 className="text-sm font-bold text-[#1E293B]">Step 7: Review & Submit for Verification</h3>
                <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E7E2D8] space-y-2">
                  <p><strong>Business Name:</strong> {businessName || 'Majuli Heritage Weaves'}</p>
                  <p><strong>Owner:</strong> {ownerName || 'Deborah Saikia'} ({email || 'owner@domain.in'})</p>
                  <p><strong>Category:</strong> {category}</p>
                  <p><strong>Location:</strong> {city || 'Guwahati'}, {state}</p>
                  <p><strong>WhatsApp:</strong> {whatsapp || phone || '+91 94350 88712'}</p>
                  <p><strong>Selected Services:</strong> {selectedServices.join(', ') || 'None selected'}</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg text-[#1E293B] text-xs">
                  Upon submission, your application will be routed to the ONVER Admin Dashboard for review. Once verified, your public storefront slug and QR standee will be published.
                </div>
              </div>
            )}

            {/* Step Navigation Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 rounded-lg border border-[#E7E2D8] text-xs font-semibold text-[#1E293B] hover:bg-slate-50 flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
              ) : (
                <div></div>
              )}

              {step < 7 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-lg bg-[#D97706] text-white text-xs font-semibold hover:bg-[#B45309] flex items-center gap-1 shadow-soft"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishBusinessOnboarding}
                  className="px-6 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 flex items-center gap-1 shadow-soft"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit for Verification</span>
                </button>
              )}
            </div>

          </div>
        )}

        {/* ================= STUDENT PARTNER REGISTRATION ================= */}
        {selectedRole === 'student_partner' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E7E2D8] shadow-card space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#1E293B]">Student Partner Application</h2>
              <p className="text-xs text-[#64748B]">Join our network of college digital creators across North-East India.</p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Baruah"
                    value={ownerName}
                    onChange={(e) => { setOwnerName(e.target.value); setErrors((prev) => ({ ...prev, ownerName: '' })); }}
                    className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.ownerName ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                  />
                  {errors.ownerName && <p className="text-red-500 text-[11px] mt-0.5">{errors.ownerName}</p>}
                </div>
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="student@tezu.ac.in"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: '' })); }}
                    className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.email ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                  />
                  {errors.email && <p className="text-red-500 text-[11px] mt-0.5">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">College / Institution *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tezpur University"
                    value={college}
                    onChange={(e) => { setCollege(e.target.value); setErrors((prev) => ({ ...prev, college: '' })); }}
                    className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#D97706] ${errors.college ? 'border-red-400' : 'border-[#E7E2D8]'}`}
                  />
                  {errors.college && <p className="text-red-500 text-[11px] mt-0.5">{errors.college}</p>}
                </div>
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Course & Degree *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. B.Tech Computer Science"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#1E293B] mb-1.5">Select Your Skills *</label>
                <div className="flex flex-wrap gap-1.5">
                  {allSkills.map((sk) => {
                    const isSelected = studentSkills.includes(sk);
                    return (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => {
                          if (isSelected) setStudentSkills(studentSkills.filter((s) => s !== sk));
                          else setStudentSkills([...studentSkills, sk]);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          isSelected ? 'bg-[#1E293B] text-white border-[#1E293B]' : 'bg-[#FAF7F2] border-[#E7E2D8] text-[#64748B]'
                        }`}
                      >
                        {sk}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Portfolio Link / Behance</label>
                  <input
                    type="url"
                    placeholder="https://myportfolio.com"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">GitHub / LinkedIn URL</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#1E293B] mb-1">Bio / Past Experience</label>
                <textarea
                  rows={3}
                  placeholder="Tell businesses about projects you have built or design tools you master..."
                  value={studentBio}
                  onChange={(e) => setStudentBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    // Basic student form validation
                    const studentErrors: Record<string, string> = {};
                    if (!ownerName.trim()) studentErrors.ownerName = 'Full name is required';
                    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                      studentErrors.email = 'Valid email address is required';
                    if (!college.trim()) studentErrors.college = 'Institution is required';
                    if (studentSkills.length === 0) studentErrors.skills = 'Select at least one skill';
                    if (Object.keys(studentErrors).length > 0) {
                      setErrors(studentErrors);
                      return;
                    }
                    handleFinishStudentOnboarding();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold shadow-soft flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit Student Application for Review</span>
                </button>
                {errors.skills && <p className="text-red-500 text-[11px] mt-1 text-center">{errors.skills}</p>}
              </div>
            </div>
          </div>
        )}

        <div className="text-center text-xs text-[#64748B]">
          Already have an account?{' '}
          <Link href="/login" className="text-[#D97706] font-semibold hover:underline">
            Sign In here
          </Link>
        </div>

        {/* Regional Voice Onboarding Modal */}
        <VoiceOnboardingModal
          isOpen={showVoiceModal}
          onClose={() => setShowVoiceModal(false)}
          onApplyExtractedData={(data) => {
            if (data.businessName) setBusinessName(data.businessName);
            if (data.category) setCategory(data.category);
            if (data.city) setCity(data.city);
            if (data.state) setState(data.state);
            if (data.phone) {
              setPhone(data.phone);
              setWhatsapp(data.phone);
            }
            if (data.description) setDescription(data.description);
            setStep(2); // advance to review details
          }}
        />

      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500 text-sm">Loading registration...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
