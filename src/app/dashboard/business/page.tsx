'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/data-store';
import {
  Business,
  CatalogueItem,
  Project,
  CustomerEnquiry,
  ServiceCategory,
  EnquiryStatus,
} from '@/types';
import { formatINR, formatDate } from '@/lib/utils';
import QRCode from 'qrcode';
import { DashboardShell, NotificationItem, SidebarItem } from '@/components/dashboard/DashboardShell';
import { StatusBadge, getStatusTone, EmptyState, Modal } from '@/components/dashboard/DashboardUI';
import { ImageUploader } from '@/components/media/ImageUploader';
import { DashboardVisualBanner } from '@/components/dashboard/DashboardVisualBanner';
import {
  LayoutDashboard,
  Store,
  ShoppingBag,
  Briefcase,
  QrCode,
  Settings,
  Plus,
  Trash2,
  ExternalLink,
  Printer,
  MessageSquare,
  Check,
  CheckCircle2,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

function BusinessDashboardContent() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get('tab') || 'overview';
  const initialNav =
    rawTab === 'enquiries' || rawTab === 'ai' ? 'business' : rawTab;

  const { user } = useAuth();
  const [activeNav, setActiveNav] = useState(initialNav);
  const [businessSubTab, setBusinessSubTab] = useState<'profile' | 'enquiries' | 'ai'>(
    rawTab === 'enquiries' ? 'enquiries' : rawTab === 'ai' ? 'ai' : 'profile'
  );

  // Data state
  const [business, setBusiness] = useState<Business | null>(null);
  const [catalogue, setCatalogue] = useState<CatalogueItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [services, setServices] = useState<ServiceCategory[]>([]);
  const [qrSvg, setQrSvg] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Modals
  const [showAddCatalogueModal, setShowAddCatalogueModal] = useState(false);
  const [showRequestServiceModal, setShowRequestServiceModal] = useState(false);
  const [showRevisionModal, setShowRevisionModal] = useState<{ projectId: string; deliverableId: string } | null>(null);
  const [revisionFeedback, setRevisionFeedback] = useState('');

  // Catalogue Form
  const [itemName, setItemName] = useState('');
  const [itemDesc, setItemDesc] = useState('');
  const [itemCat, setItemCat] = useState('');
  const [itemType, setItemType] = useState<'product' | 'service'>('product');
  const [itemPrice, setItemPrice] = useState('');
  const [isPriceOnRequest, setIsPriceOnRequest] = useState(false);
  const [itemImage, setItemImage] = useState('');

  // Service Request Form
  const [reqServiceCat, setReqServiceCat] = useState('Modern Digital Storefront & Website');
  const [reqTitle, setReqTitle] = useState('');
  const [reqDesc, setReqDesc] = useState('');
  const [reqBudget, setReqBudget] = useState('5000');
  const [reqDate, setReqDate] = useState('2026-03-01');

  // Messaging State
  const [selectedProjectForChat, setSelectedProjectForChat] = useState<Project | null>(null);
  const [newMessageText, setNewMessageText] = useState('');

  // AI Assistant State
  const [aiGeneratedOutput, setAiGeneratedOutput] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const refreshData = () => {
    try {
      const biz = user?.businessId
        ? dataStore.getBusinessById(user.businessId)
        : dataStore.getBusinesses()[0];

      if (biz) {
        setBusiness(biz);
        setCatalogue(dataStore.getCatalogueByBusiness(biz.id));
        setProjects(dataStore.getProjectsByBusiness(biz.id));
        setEnquiries(dataStore.getEnquiriesByBusiness(biz.id));
        setServices(dataStore.getServices());

        const url =
          typeof window !== 'undefined'
            ? `${window.location.origin}/b/${biz.slug}?src=qr`
            : `https://onver.in/b/${biz.slug}?src=qr`;
        QRCode.toString(
          url,
          { type: 'svg', margin: 1, color: { dark: '#1E293B', light: '#FFFFFF' } },
          (err, svg) => {
            if (!err && svg) setQrSvg(svg);
            else if (err) console.warn('QR generation failed:', err.message);
          }
        );
      }
    } catch (err) {
      console.error('Failed to load business data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('onver_storage_update', refreshData);
    return () => window.removeEventListener('onver_storage_update', refreshData);
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-8 text-xs text-[#64748B]">
        <div className="text-center space-y-2">
          <div className="w-6 h-6 border-2 border-[#D97706] border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Loading business workspace...</p>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] p-6 sm:p-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <DashboardVisualBanner
            roleLabel="Business Studio"
            slides={[
              {
                badge: 'Get Started',
                headline: 'Launch your business,',
                highlight: 'anywhere in the world.',
                subtext: 'Create your digital storefront, generate a QR identity, and connect with skilled digital partners.',
                image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Register Your Business',
                onCta: () => { window.location.href = '/register'; },
              },
            ]}
            showcaseCards={[
              { title: 'Storefront', tag: 'Global', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80' },
              { title: 'Digital Talent', tag: 'Verified', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80' },
              { title: 'QR Identity', tag: 'Instant', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80' },
            ]}
          />
          <EmptyState
            icon={Store}
            title="No business profile yet"
            description="Register your business to unlock your storefront, product catalogue, service requests, and QR identity."
            action={
              <Link
                href="/register"
                className="inline-block px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
              >
                Register Your Business
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  // Action Handlers
  const handleAddCatalogue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    dataStore.addCatalogueItem({
      businessId: business.id,
      name: itemName.trim(),
      description: itemDesc.trim(),
      category: itemCat.trim() || 'General',
      itemType,
      price: isPriceOnRequest || !itemPrice ? undefined : Number(itemPrice),
      isPriceOnRequest,
      imageUrl:
        itemImage.trim() ||
        'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
      isAvailable: true,
    });

    setItemName('');
    setItemDesc('');
    setItemCat('');
    setItemPrice('');
    setItemImage('');
    setShowAddCatalogueModal(false);
    setStatusNotice('Catalogue item added.');
    refreshData();
  };

  const handleRequestService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqTitle.trim() || !reqDesc.trim()) return;

    dataStore.requestProject({
      businessId: business.id,
      businessName: business.name,
      serviceCategory: reqServiceCat,
      title: reqTitle.trim(),
      description: reqDesc.trim(),
      budget: Number(reqBudget),
      targetDate: reqDate,
    });

    setReqTitle('');
    setReqDesc('');
    setShowRequestServiceModal(false);
    setActiveNav('projects');
    setStatusNotice('Service request submitted for admin review.');
    refreshData();
  };

  const handleApproveQuotation = (projectId: string) => {
    dataStore.acceptQuotation(projectId);
    setStatusNotice('Quotation scope approved.');
    refreshData();
  };

  const handleApproveDeliverable = (projectId: string, deliverableId: string) => {
    dataStore.approveDeliverable(projectId, deliverableId);
    setStatusNotice('Deliverable approved.');
    refreshData();
  };

  const handleSubmitRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showRevisionModal || !revisionFeedback.trim()) return;
    dataStore.requestRevision(showRevisionModal.projectId, showRevisionModal.deliverableId, revisionFeedback.trim());
    setShowRevisionModal(null);
    setRevisionFeedback('');
    setStatusNotice('Revision request sent to student partner.');
    refreshData();
  };

  const handleCompleteProject = (projectId: string) => {
    const targetProject = projects.find((p) => p.id === projectId);
    const payoutLabel = targetProject
      ? formatINR(targetProject.studentShare, targetProject.currencyCode || business?.currencyCode || 'USD')
      : 'the student share';
    if (
      confirm(
        `Approve project completion? This will finalize the project and disburse ${payoutLabel} to the student with ${
          targetProject?.commissionPct ?? 20
        }% ONVER platform settlement.`
      )
    ) {
      dataStore.completeProject(projectId);
      setStatusNotice('Project completed and ledger updated.');
      refreshData();
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectForChat || !newMessageText.trim()) return;
    dataStore.addProjectMessage(selectedProjectForChat.id, {
      senderId: user?.id || 'u-owner-1',
      senderName: business.name,
      senderRole: 'business_owner',
      message: newMessageText.trim(),
    });
    setNewMessageText('');
    refreshData();
    const updated = dataStore.getProjectById(selectedProjectForChat.id);
    if (updated) setSelectedProjectForChat(updated);
  };

  const handleGenerateAiContent = (type: 'desc' | 'caption' | 'faq') => {
    setIsAiGenerating(true);
    setTimeout(() => {
      if (type === 'desc') {
        setAiGeneratedOutput(
          `${business.name} is a local enterprise in ${business.city}, ${business.state}, dedicated to authentic regional craftsmanship and reliable customer service.`
        );
      } else if (type === 'caption') {
        setAiGeneratedOutput(
          `Rooted in craft, made with care in ${[business.city, business.state].filter(Boolean).join(', ')}. Scan our ONVER QR code or visit our storefront to explore our catalogue.\n\n#ONVER #LocalBusiness #SupportLocal`
        );
      } else {
        setAiGeneratedOutput(
          `Q: How are your products made?\nA: Crafted with care in ${business.city || 'our studio'}.\n\nQ: Do you accept online and delivery enquiries?\nA: Yes, submit an enquiry on our ONVER storefront for order and delivery details.`
        );
      }
      setIsAiGenerating(false);
    }, 450);
  };

  // Pending actions
  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;
  const quotedProjects = projects.filter((p) => p.status === 'quoted' && p.quotation && !p.quotation.isAccepted);
  const pendingDeliverablesCount = projects.reduce(
    (acc, p) => acc + p.deliverables.filter((d) => !d.isApproved).length,
    0
  );
  const activeProjects = projects.filter((p) => p.status !== 'completed' && p.status !== 'cancelled');

  const notifications: NotificationItem[] = [
    ...quotedProjects.map((p) => ({
      id: `q-${p.id}`,
      title: 'Quotation awaiting approval',
      detail: `${p.title} (${formatINR(p.agreedPrice)})`,
      onClick: () => setActiveNav('projects'),
    })),
    ...(pendingDeliverablesCount > 0
      ? [
          {
            id: 'deliv-pending',
            title: `${pendingDeliverablesCount} deliverable(s) to review`,
            detail: 'Review submitted work in Services & Projects',
            onClick: () => setActiveNav('projects'),
          },
        ]
      : []),
    ...(newEnquiriesCount > 0
      ? [
          {
            id: 'enq-new',
            title: `${newEnquiriesCount} new customer enquiry`,
            detail: 'Open My Business → Enquiries',
            onClick: () => {
              setActiveNav('business');
              setBusinessSubTab('enquiries');
            },
          },
        ]
      : []),
  ];

  const navItems: SidebarItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'business', label: 'My Business', icon: Store, badge: newEnquiriesCount },
    { id: 'catalogue', label: 'Catalogue', icon: ShoppingBag },
    {
      id: 'projects',
      label: 'Services & Projects',
      icon: Briefcase,
      badge: quotedProjects.length + pendingDeliverablesCount,
    },
    { id: 'qr', label: 'QR Identity', icon: QrCode },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const pageTitles: Record<string, string> = {
    overview: 'Overview',
    business: 'My Business',
    catalogue: 'Catalogue',
    projects: 'Services & Projects',
    qr: 'QR Identity',
    settings: 'Settings',
  };

  return (
    <DashboardShell
      workspaceLabel="Business"
      pageTitle={pageTitles[activeNav] || 'Overview'}
      navItems={navItems}
      activeNav={activeNav}
      onSelectNav={setActiveNav}
      notifications={notifications}
      headerActions={
        <button
          type="button"
          onClick={() => setShowRequestServiceModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Request Service</span>
        </button>
      }
    >
      {statusNotice && (
        <div className="mb-5 px-4 py-2.5 rounded-lg bg-white border border-[#E7E2D8] text-xs text-[#111827] flex items-center justify-between">
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            className="text-[#64748B] hover:text-[#111827] text-xs font-medium"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ================= OVERVIEW ================= */}
      {activeNav === 'overview' && (
        <div className="space-y-6">
          <DashboardVisualBanner
            roleLabel="Business Studio"
            slides={[
              {
                badge: 'Storefront',
                headline: 'Your business, online and',
                highlight: 'ready to discover.',
                subtext: `Manage ${business.name}'s digital storefront, QR standee, and customer enquiries from one place.`,
                image:
                  business.coverUrl ||
                  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Add Catalogue Item',
                onCta: () => setShowAddCatalogueModal(true),
              },
              {
                badge: 'Digital Upgrade',
                headline: 'Hire vetted student talent.',
                highlight: 'Days, not months.',
                subtext: 'Request photography, branding, or website upgrades with clear milestones and transparent pricing.',
                image:
                  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Request Service',
                onCta: () => setShowRequestServiceModal(true),
              },
            ]}
            showcaseCards={[
              {
                title: business.name,
                tag: 'Storefront',
                image:
                  business.coverUrl ||
                  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
              },
              {
                title: catalogue[0]?.name || 'Catalogue',
                tag: 'Featured',
                image:
                  catalogue[0]?.imageUrl ||
                  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
              },
              {
                title: 'Counter QR',
                tag: `${business.totalQrScans || 0} Scans`,
                image:
                  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80',
              },
            ]}
          />

          {/* Status & Profile Completion Bar */}
          <div className="bg-white rounded-xl border border-[#E7E2D8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold text-[#111827]">{business.name}</h2>
                <StatusBadge
                  label={business.status === 'approved' ? 'Verified' : business.status.replace('_', ' ')}
                  tone={getStatusTone(business.status)}
                />
              </div>
              <p className="text-xs text-[#64748B]">
                {business.category} · {business.city}, {business.state}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/b/${business.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white text-xs font-medium text-[#111827] hover:bg-slate-50"
              >
                <span>Storefront</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveNav('qr')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white text-xs font-medium text-[#111827] hover:bg-slate-50"
              >
                <QrCode className="w-3.5 h-3.5 text-[#64748B]" />
                <span>QR Standee</span>
              </button>
            </div>
          </div>

          {/* Key Operational Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Profile Completion</span>
                <span className="font-semibold text-[#111827]">{business.profileCompletionPct}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D97706] rounded-full"
                  style={{ width: `${business.profileCompletionPct}%` }}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#64748B]">Active Projects</p>
                <p className="text-xl font-semibold text-[#111827] mt-0.5">{activeProjects.length}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNav('projects')}
                className="text-xs font-medium text-[#D97706] hover:underline"
              >
                Open
              </button>
            </div>

            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#64748B]">New Enquiries</p>
                <p className="text-xl font-semibold text-[#111827] mt-0.5">{newEnquiriesCount}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveNav('business');
                  setBusinessSubTab('enquiries');
                }}
                className="text-xs font-medium text-[#D97706] hover:underline"
              >
                Inbox
              </button>
            </div>
          </div>

          {/* Two-column Actionable Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Active Projects & Pending Actions */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-[#E7E2D8]">
              <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Active Projects</h3>
                <button
                  type="button"
                  onClick={() => setActiveNav('projects')}
                  className="text-xs font-medium text-[#D97706] hover:underline"
                >
                  View all
                </button>
              </div>

              {projects.length > 0 ? (
                <div className="divide-y divide-[#E7E2D8]">
                  {projects.slice(0, 3).map((proj) => (
                    <div key={proj.id} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{proj.title}</p>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            {proj.assignedStudentName || 'Awaiting student assignment'} · {formatINR(proj.agreedPrice)}
                          </p>
                        </div>
                        <StatusBadge
                          label={proj.status.replace('_', ' ')}
                          tone={getStatusTone(proj.status)}
                        />
                      </div>

                      {proj.status === 'quoted' && proj.quotation && !proj.quotation.isAccepted && (
                        <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs">
                          <span className="text-amber-900">
                            Quotation ready ({formatINR(proj.agreedPrice)}) — approve scope to begin.
                          </span>
                          <button
                            type="button"
                            onClick={() => handleApproveQuotation(proj.id)}
                            className="px-2.5 py-1 rounded-md bg-[#D97706] text-white font-medium hover:bg-[#B45309] flex-shrink-0"
                          >
                            Approve
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#64748B]">
                  No active projects. Request a digital service to get matched with a student partner.
                </div>
              )}
            </div>

            {/* Recent Enquiries */}
            <div className="bg-white rounded-xl border border-[#E7E2D8]">
              <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Recent Activity</h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('business');
                    setBusinessSubTab('enquiries');
                  }}
                  className="text-xs font-medium text-[#D97706] hover:underline"
                >
                  All enquiries
                </button>
              </div>
              {enquiries.length > 0 ? (
                <div className="divide-y divide-[#E7E2D8]">
                  {enquiries.slice(0, 4).map((enq) => (
                    <div key={enq.id} className="p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#111827] truncate">{enq.customerName}</span>
                        <StatusBadge label={enq.status} tone={getStatusTone(enq.status)} />
                      </div>
                      <p className="text-xs text-[#64748B] line-clamp-1">{enq.message}</p>
                      <p className="text-[11px] text-slate-400">{formatDate(enq.createdAt)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#64748B]">No recent customer enquiries.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= MY BUSINESS (PROFILE, ENQUIRIES, AI) ================= */}
      {activeNav === 'business' && (
        <div className="space-y-6">
          <div className="flex items-center gap-1 border-b border-[#E7E2D8]">
            {[
              { id: 'profile', label: 'Business Profile' },
              { id: 'enquiries', label: `Customer Enquiries (${enquiries.length})` },
              { id: 'ai', label: 'AI Copy Assistant' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBusinessSubTab(tab.id as any)}
                className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                  businessSubTab === tab.id
                    ? 'border-[#D97706] text-[#D97706]'
                    : 'border-transparent text-[#64748B] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {businessSubTab === 'profile' && (
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-6 space-y-5 max-w-3xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-lg border border-[#E7E2D8] overflow-hidden bg-slate-50 flex-shrink-0">
                    <img
                      src={business.logoUrl || business.coverUrl}
                      alt={business.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-[#111827]">{business.name}</h2>
                    <p className="text-xs text-[#64748B]">{business.tagline}</p>
                  </div>
                </div>
                <StatusBadge label={business.status.replace('_', ' ')} tone={getStatusTone(business.status)} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E7E2D8] text-xs">
                <div>
                  <span className="text-[#64748B]">Category</span>
                  <p className="font-medium text-[#111827] mt-0.5">{business.category}</p>
                </div>
                <div>
                  <span className="text-[#64748B]">Location</span>
                  <p className="font-medium text-[#111827] mt-0.5">
                    {business.addressLine}, {business.city}, {business.state}
                  </p>
                </div>
                <div>
                  <span className="text-[#64748B]">Phone / WhatsApp</span>
                  <p className="font-medium text-[#111827] mt-0.5">{business.whatsapp || business.phone}</p>
                </div>
                <div>
                  <span className="text-[#64748B]">Public URL</span>
                  <Link
                    href={`/b/${business.slug}`}
                    target="_blank"
                    className="block font-medium text-[#D97706] hover:underline mt-0.5"
                  >
                    onver.in/b/{business.slug}
                  </Link>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E7E2D8] text-xs">
                <span className="text-[#64748B]">Description</span>
                <p className="text-[#111827] mt-1 leading-relaxed">{business.description}</p>
              </div>

              {/* Brand & Storefront Media Upload */}
              <div className="pt-4 border-t border-[#E7E2D8] space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-[#111827]">Storefront Media</h3>
                  <p className="text-[11px] text-[#64748B]">Upload your business logo, cover banner, and gallery photo.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ImageUploader
                    label="Business Logo"
                    value={business.logoUrl}
                    folder="logos"
                    aspectClass="h-28"
                    onChange={(url) => {
                      dataStore.updateBusiness(business.id, { logoUrl: url });
                      setStatusNotice('Business logo updated.');
                      refreshData();
                    }}
                  />
                  <ImageUploader
                    label="Storefront Cover Photo"
                    value={business.coverUrl}
                    folder="covers"
                    aspectClass="h-28"
                    onChange={(url) => {
                      dataStore.updateBusiness(business.id, { coverUrl: url });
                      setStatusNotice('Cover photo updated.');
                      refreshData();
                    }}
                  />
                </div>
                <ImageUploader
                  label="Workshop / Gallery Highlight Photo"
                  value={business.images?.[0]}
                  folder="gallery"
                  aspectClass="h-32"
                  onChange={(url) => {
                    const nextImages = url ? [url, ...(business.images || []).slice(1)] : (business.images || []).slice(1);
                    dataStore.updateBusiness(business.id, { images: nextImages });
                    setStatusNotice('Gallery photo updated.');
                    refreshData();
                  }}
                />
              </div>
            </div>
          )}

          {businessSubTab === 'enquiries' && (
            <div className="space-y-3">
              {enquiries.length > 0 ? (
                enquiries.map((enq) => (
                  <div key={enq.id} className="bg-white rounded-xl border border-[#E7E2D8] p-5 space-y-3 text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#111827]">{enq.customerName}</p>
                        <p className="text-[#64748B]">
                          {enq.customerEmail}
                          {enq.customerPhone ? ` · ${enq.customerPhone}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-[#64748B]">{formatDate(enq.createdAt)}</span>
                        <StatusBadge label={enq.status} tone={getStatusTone(enq.status)} />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8] text-[#111827]">
                      {enq.itemName && (
                        <p className="font-medium mb-1 text-[#1E293B]">Item: {enq.itemName}</p>
                      )}
                      <p>{enq.message}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#64748B]">
                        Source: {enq.source === 'qr_scan' ? 'QR Standee' : 'Storefront'}
                      </span>
                      <div className="flex items-center gap-2">
                        {enq.customerPhone && (
                          <a
                            href={`https://wa.me/${enq.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                              `Hello ${enq.customerName}, thank you for contacting ${business.name}.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white text-[#111827] font-medium hover:bg-slate-50"
                          >
                            WhatsApp Reply
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            const nextStatus: EnquiryStatus = enq.status === 'new' ? 'contacted' : 'resolved';
                            dataStore.updateEnquiryStatus(enq.id, nextStatus);
                            refreshData();
                          }}
                          className="px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white text-[#111827] font-medium hover:bg-slate-50"
                        >
                          Mark {enq.status === 'new' ? 'Contacted' : 'Resolved'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  icon={MessageSquare}
                  title="No customer enquiries yet"
                  description="Enquiries submitted from your public storefront or QR standee will appear here."
                />
              )}
            </div>
          )}

          {businessSubTab === 'ai' && (
            <div className="space-y-4 max-w-3xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'desc', title: 'Business Bio', sub: 'Profile description draft' },
                  { id: 'caption', title: 'Social Caption', sub: 'Instagram / WhatsApp post' },
                  { id: 'faq', title: 'Storefront FAQs', sub: 'Common customer answers' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleGenerateAiContent(opt.id as any)}
                    className="p-4 bg-white rounded-xl border border-[#E7E2D8] text-left hover:border-[#D97706] transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>{opt.title}</span>
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-1">{opt.sub}</p>
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-[#E7E2D8] p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#111827]">Draft Output</span>
                  {aiGeneratedOutput && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(aiGeneratedOutput);
                        setStatusNotice('Draft copied to clipboard.');
                      }}
                      className="text-[#D97706] font-medium hover:underline"
                    >
                      Copy
                    </button>
                  )}
                </div>
                {isAiGenerating ? (
                  <div className="py-8 text-center text-xs text-[#64748B] flex items-center justify-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D97706]" />
                    <span>Generating draft...</span>
                  </div>
                ) : aiGeneratedOutput ? (
                  <pre className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8] text-xs text-[#111827] whitespace-pre-wrap font-sans leading-relaxed">
                    {aiGeneratedOutput}
                  </pre>
                ) : (
                  <p className="py-6 text-center text-xs text-[#64748B]">
                    Select a content type above to generate a draft from your business profile.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= CATALOGUE ================= */}
      {activeNav === 'catalogue' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B]">{catalogue.length} item(s) listed on your storefront</p>
            <button
              type="button"
              onClick={() => setShowAddCatalogueModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Item</span>
            </button>
          </div>

          {catalogue.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {catalogue.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#E7E2D8] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {item.imageUrl && (
                      <div className="h-40 bg-slate-100 relative overflow-hidden">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#111827] truncate">{item.name}</h4>
                        <StatusBadge label={item.itemType} tone="neutral" />
                      </div>
                      <p className="text-xs text-[#64748B] line-clamp-2">{item.description}</p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[#E7E2D8] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#111827]">
                      {item.isPriceOnRequest || !item.price ? 'Price on Request' : formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Delete this catalogue item?')) {
                          dataStore.deleteCatalogueItem(item.id);
                          refreshData();
                        }
                      }}
                      aria-label={`Delete ${item.name}`}
                      className="p-1 rounded text-[#64748B] hover:text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={ShoppingBag}
              title="No catalogue items yet"
              description="Add products or services so customers can browse your offerings."
              action={
                <button
                  type="button"
                  onClick={() => setShowAddCatalogueModal(true)}
                  className="px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium"
                >
                  Add First Item
                </button>
              }
            />
          )}
        </div>
      )}

      {/* ================= SERVICES & PROJECTS ================= */}
      {activeNav === 'projects' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B]">Manage quotations, milestones, deliverables, and completion.</p>
            <button
              type="button"
              onClick={() => setShowRequestServiceModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Request Service</span>
            </button>
          </div>

          {projects.length > 0 ? (
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-white rounded-xl border border-[#E7E2D8] p-5 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E7E2D8]">
                    <div>
                      <p className="text-[11px] font-medium text-[#64748B]">{proj.serviceCategory}</p>
                      <h3 className="text-base font-semibold text-[#111827] mt-0.5">{proj.title}</h3>
                      <p className="text-xs text-[#64748B] mt-1">{proj.description}</p>
                    </div>
                    <StatusBadge label={proj.status.replace('_', ' ')} tone={getStatusTone(proj.status)} />
                  </div>

                  {/* Compact Financial Summary */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                      <span className="text-[#64748B]">Total</span>
                      <p className="font-semibold text-[#111827] mt-0.5">{formatINR(proj.agreedPrice)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                      <span className="text-[#64748B]">Student (80%)</span>
                      <p className="font-semibold text-[#111827] mt-0.5">{formatINR(proj.studentShare)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                      <span className="text-[#64748B]">Platform (20%)</span>
                      <p className="font-semibold text-[#111827] mt-0.5">{formatINR(proj.platformFee)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                      <span className="text-[#64748B]">Target Date</span>
                      <p className="font-semibold text-[#111827] mt-0.5">{proj.targetCompletionDate || 'Flexible'}</p>
                    </div>
                  </div>

                  {/* Quotation */}
                  {proj.quotation && (
                    <div className="p-4 rounded-lg border border-[#E7E2D8] bg-[#FAF7F2] space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#111827]">Quotation Scope</span>
                        {proj.quotation.isAccepted ? (
                          <StatusBadge label="Scope Approved" tone="success" />
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleApproveQuotation(proj.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
                          >
                            Approve Scope
                          </button>
                        )}
                      </div>
                      <p className="text-[#64748B]">{proj.quotation.scopeSummary}</p>
                    </div>
                  )}

                  {/* Milestones */}
                  {proj.milestones.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-[#111827]">Milestones</h4>
                      <div className="divide-y divide-[#E7E2D8] border border-[#E7E2D8] rounded-lg">
                        {proj.milestones.map((ms) => (
                          <div key={ms.id} className="p-3 flex items-center justify-between gap-3 text-xs">
                            <div>
                              <p className="font-medium text-[#111827]">{ms.title}</p>
                              <p className="text-[#64748B]">{ms.description}</p>
                            </div>
                            <div className="flex items-center gap-2.5 flex-shrink-0">
                              <span className="font-medium text-[#111827]">{formatINR(ms.amount)}</span>
                              <StatusBadge label={ms.status} tone={getStatusTone(ms.status)} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Deliverables */}
                  {proj.deliverables.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-[#111827]">Deliverables</h4>
                      <div className="space-y-2">
                        {proj.deliverables.map((deliv) => (
                          <div key={deliv.id} className="p-3.5 rounded-lg border border-[#E7E2D8] space-y-2.5 text-xs">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="font-medium text-[#111827]">{deliv.title}</p>
                                <p className="text-[#64748B] mt-0.5">{deliv.description}</p>
                                {deliv.externalUrl && (
                                  <a
                                    href={deliv.externalUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-[#D97706] hover:underline mt-1"
                                  >
                                    <span>Preview Link</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                              </div>
                              <StatusBadge
                                label={deliv.isApproved ? 'Approved' : 'Pending Review'}
                                tone={deliv.isApproved ? 'success' : 'warning'}
                              />
                            </div>

                            {!deliv.isApproved && (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleApproveDeliverable(proj.id, deliv.id)}
                                  className="px-3 py-1.5 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309] inline-flex items-center gap-1"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Approve</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setShowRevisionModal({ projectId: proj.id, deliverableId: deliv.id })}
                                  className="px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white text-[#111827] font-medium hover:bg-slate-50"
                                >
                                  Request Revision
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#E7E2D8] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectForChat(proj)}
                      className="px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white text-[#111827] font-medium hover:bg-slate-50 inline-flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>Messages ({proj.messages.length})</span>
                    </button>

                    {proj.status !== 'completed' && (
                      <button
                        type="button"
                        onClick={() => handleCompleteProject(proj.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-medium hover:bg-[#1E293B] inline-flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve & Complete Project</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Briefcase}
              title="No service projects yet"
              description="Request a digital transformation service to work with a vetted student partner."
              action={
                <button
                  type="button"
                  onClick={() => setShowRequestServiceModal(true)}
                  className="px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium"
                >
                  Request Service
                </button>
              }
            />
          )}
        </div>
      )}

      {/* ================= QR IDENTITY ================= */}
      {activeNav === 'qr' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
            <div>
              <p className="text-xs text-[#64748B]">
                Total scans recorded: <strong className="text-[#111827]">{business.totalQrScans || 0}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Standee Artwork</span>
            </button>
          </div>

          <div className="max-w-sm mx-auto bg-white rounded-2xl p-8 border border-[#E7E2D8] text-center space-y-5">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                ONVER Digital Identity
              </p>
              <h3 className="text-lg font-semibold text-[#111827]">{business.name}</h3>
              <p className="text-xs text-[#64748B]">
                {business.city}, {business.state}
              </p>
            </div>

            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E7E2D8] inline-block">
              {qrSvg ? (
                <div className="w-48 h-48 mx-auto" dangerouslySetInnerHTML={{ __html: qrSvg }} />
              ) : (
                <QrCode className="w-48 h-48 mx-auto text-[#1E293B]" />
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-[#111827]">Scan to view products & enquire</p>
              <p className="text-[11px] font-mono text-[#64748B]">onver.in/b/{business.slug}</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= SETTINGS ================= */}
      {activeNav === 'settings' && (
        <div className="bg-white rounded-xl border border-[#E7E2D8] p-6 max-w-2xl space-y-5 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-[#111827]">Workspace Settings</h2>
            <p className="text-[#64748B] mt-0.5">Account and storefront configuration.</p>
          </div>

          <div className="divide-y divide-[#E7E2D8] border-t border-[#E7E2D8]">
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Verification Status</p>
                <p className="text-[#64748B]">Reviewed by ONVER Platform Administration</p>
              </div>
              <StatusBadge label={business.status.replace('_', ' ')} tone={getStatusTone(business.status)} />
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Public Storefront URL</p>
                <p className="text-[#64748B]">onver.in/b/{business.slug}</p>
              </div>
              <Link
                href={`/b/${business.slug}`}
                target="_blank"
                className="px-3 py-1.5 rounded-lg border border-[#E7E2D8] text-[#111827] font-medium hover:bg-slate-50"
              >
                Open
              </Link>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Account Email</p>
                <p className="text-[#64748B]">{user?.email || business.email}</p>
              </div>
              <span className="text-[#64748B]">Business Owner</span>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODALS ================= */}
      <Modal
        open={showAddCatalogueModal}
        onClose={() => setShowAddCatalogueModal(false)}
        title="Add Catalogue Item"
      >
        <form onSubmit={handleAddCatalogue} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#111827] mb-1">Item Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Muga Silk Scarf"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#111827] mb-1">Type</label>
              <select
                value={itemType}
                onChange={(e) => setItemType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              >
                <option value="product">Product</option>
                <option value="service">Service</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#111827] mb-1">Category</label>
              <input
                type="text"
                placeholder="e.g. Silk Attire"
                value={itemCat}
                onChange={(e) => setItemCat(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
          </div>
          <div>
            <label className="block font-medium text-[#111827] mb-1">Price (₹ INR)</label>
            <input
              type="number"
              placeholder="e.g. 2500"
              disabled={isPriceOnRequest}
              value={itemPrice}
              onChange={(e) => setItemPrice(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] disabled:bg-slate-100"
            />
            <label className="flex items-center gap-2 mt-1.5 text-[#64748B] cursor-pointer">
              <input
                type="checkbox"
                checked={isPriceOnRequest}
                onChange={(e) => setIsPriceOnRequest(e.target.checked)}
                className="rounded text-[#D97706]"
              />
              <span>Price on Request</span>
            </label>
          </div>
          <div>
            <label className="block font-medium text-[#111827] mb-1">Description</label>
            <textarea
              rows={2}
              value={itemDesc}
              onChange={(e) => setItemDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            />
          </div>
          <ImageUploader
            label="Product / Service Photo"
            value={itemImage}
            folder="catalogue"
            aspectClass="h-28"
            onChange={(url) => setItemImage(url)}
          />
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddCatalogueModal(false)}
              className="px-4 py-2 rounded-lg border border-[#E7E2D8] font-medium text-[#111827]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
            >
              Save Item
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={showRequestServiceModal}
        onClose={() => setShowRequestServiceModal(false)}
        title="Request Digital Service"
        subtitle="ONVER will issue a formal quotation and assign a verified student partner."
      >
        <form onSubmit={handleRequestService} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#111827] mb-1">Service Category *</label>
            <select
              value={reqServiceCat}
              onChange={(e) => setReqServiceCat(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            >
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-medium text-[#111827] mb-1">Project Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Product Photography for Winter Collection"
              value={reqTitle}
              onChange={(e) => setReqTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            />
          </div>
          <div>
            <label className="block font-medium text-[#111827] mb-1">Requirement Details *</label>
            <textarea
              rows={3}
              required
              value={reqDesc}
              onChange={(e) => setReqDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#111827] mb-1">Budget (₹)</label>
              <input
                type="number"
                value={reqBudget}
                onChange={(e) => setReqBudget(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#111827] mb-1">Target Date</label>
              <input
                type="date"
                value={reqDate}
                onChange={(e) => setReqDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowRequestServiceModal(false)}
              className="px-4 py-2 rounded-lg border border-[#E7E2D8] font-medium text-[#111827]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
            >
              Submit Request
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={!!selectedProjectForChat}
        onClose={() => setSelectedProjectForChat(null)}
        title={selectedProjectForChat?.title || 'Messages'}
        subtitle="Project Communication"
      >
        <div className="flex flex-col h-80">
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {selectedProjectForChat && selectedProjectForChat.messages.length > 0 ? (
              selectedProjectForChat.messages.map((m) => {
                const isMe = m.senderRole === 'business_owner';
                return (
                  <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] text-[#64748B] mb-0.5">{m.senderName}</span>
                    <div
                      className={`px-3 py-2 rounded-lg max-w-[85%] text-xs ${
                        isMe ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-[#111827]'
                      }`}
                    >
                      {m.message}
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center py-12 text-xs text-[#64748B]">No messages yet.</p>
            )}
          </div>
          <form onSubmit={handleSendMessage} className="pt-3 mt-3 border-t border-[#E7E2D8] flex gap-2">
            <input
              type="text"
              placeholder="Write a message..."
              value={newMessageText}
              onChange={(e) => setNewMessageText(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-[#E7E2D8] text-xs focus:outline-none focus:border-[#D97706]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
            >
              Send
            </button>
          </form>
        </div>
      </Modal>

      <Modal
        open={!!showRevisionModal}
        onClose={() => setShowRevisionModal(null)}
        title="Request Revision"
        subtitle="Describe the adjustments required."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSubmitRevision} className="space-y-3 text-xs">
          <textarea
            rows={4}
            required
            placeholder="Explain requested changes..."
            value={revisionFeedback}
            onChange={(e) => setRevisionFeedback(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowRevisionModal(null)}
              className="px-4 py-2 rounded-lg border border-[#E7E2D8] font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
            >
              Send Feedback
            </button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}

export default function BusinessDashboardPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[#64748B]">Loading business workspace...</div>}>
      <BusinessDashboardContent />
    </Suspense>
  );
}
