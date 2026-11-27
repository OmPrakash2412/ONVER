'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/data-store';
import {
  Business,
  StudentProfile,
  Project,
  Transaction,
  Dispute,
  BusinessStatus,
  StudentVerificationStatus,
} from '@/types';
import { formatINR } from '@/lib/utils';
import { DashboardShell, NotificationItem, SidebarItem } from '@/components/dashboard/DashboardShell';
import { StatusBadge, getStatusTone, EmptyState, Modal } from '@/components/dashboard/DashboardUI';
import {
  LayoutDashboard,
  Store,
  GraduationCap,
  Briefcase,
  DollarSign,
  AlertTriangle,
  Settings,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { user } = useAuth();

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [activeNav, setActiveNav] = useState<string>('overview');
  const [bizFilter, setBizFilter] = useState<'all' | 'pending' | 'approved' | 'suspended'>('all');
  const [studentFilter, setStudentFilter] = useState<'all' | 'pending' | 'verified'>('all');

  // Quotation & Assignment Modal State
  const [showQuoteModal, setShowQuoteModal] = useState<Project | null>(null);
  const [quotePrice, setQuotePrice] = useState('4500');
  const [quoteDays, setQuoteDays] = useState('7');
  const [quoteScope, setQuoteScope] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');

  const refreshData = () => {
    setBusinesses(dataStore.getBusinesses());
    setStudents(dataStore.getStudents());
    setProjects(dataStore.getProjects());
    setTransactions(dataStore.getTransactions());
    setDisputes(dataStore.getDisputes());
    setMetrics(dataStore.getAdminMetrics());
    setIsLoading(false);
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('onver_storage_update', refreshData);
    return () => window.removeEventListener('onver_storage_update', refreshData);
  }, []);

  const handleUpdateBusinessStatus = (id: string, status: BusinessStatus) => {
    dataStore.updateBusinessStatus(id, status);
    refreshData();
  };

  const handleUpdateStudentVerification = (id: string, status: StudentVerificationStatus) => {
    dataStore.updateStudentVerification(id, status);
    refreshData();
  };

  const handleCreateQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showQuoteModal) return;

    dataStore.createQuotation(showQuoteModal.id, {
      scopeSummary: quoteScope || `Full service digital transformation for ${showQuoteModal.title}.`,
      deliverables: [
        'Responsive mobile-first storefront assets',
        'Direct WhatsApp ordering integration',
        'Printable ONVER QR Standee artwork',
      ],
      totalPrice: Number(quotePrice),
      timelineDays: Number(quoteDays),
      revisionLimit: 3,
      terms: 'Standard ONVER managed project terms. 20% platform fee deducted upon final business approval.',
    });

    if (selectedStudentId) {
      const stud = students.find((s) => s.id === selectedStudentId);
      if (stud) {
        dataStore.assignStudentToProject(showQuoteModal.id, stud.id, stud.fullName);
      }
    }

    setShowQuoteModal(null);
    refreshData();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="text-center space-y-2 text-xs text-[#64748B]">
          <div className="w-6 h-6 border-2 border-[#D97706] border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Loading admin workspace...</p>
        </div>
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6">
        <div className="text-center max-w-sm space-y-3 bg-white p-8 rounded-xl border border-[#E7E2D8]">
          <ShieldCheck className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-semibold text-[#111827]">Admin Access Required</h2>
          <p className="text-xs text-[#64748B]">
            Sign in with an Administrator account to access platform governance.
          </p>
          <Link
            href="/login?redirect=/admin&required_role=admin"
            className="inline-block px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium"
          >
            Go to Sign In
          </Link>
        </div>
      </div>
    );
  }

  const pendingBusinesses = businesses.filter((b) => b.status === 'under_review' || b.status === 'submitted');
  const pendingStudents = students.filter((s) => s.verificationStatus === 'submitted');
  const attentionProjects = projects.filter(
    (p) => p.status === 'requested' || p.status === 'revision_requested'
  );
  const openDisputes = disputes.filter((d) => d.status === 'open');

  const filteredBusinesses = businesses.filter((b) => {
    if (bizFilter === 'pending') return b.status === 'under_review' || b.status === 'submitted';
    if (bizFilter === 'approved') return b.status === 'approved';
    if (bizFilter === 'suspended') return b.status === 'suspended' || b.status === 'rejected';
    return true;
  });

  const filteredStudents = students.filter((s) => {
    if (studentFilter === 'pending') return s.verificationStatus === 'submitted' || s.verificationStatus === 'unverified';
    if (studentFilter === 'verified') return s.verificationStatus === 'verified';
    return true;
  });

  const notifications: NotificationItem[] = [
    ...(pendingBusinesses.length > 0
      ? [
          {
            id: 'n-biz',
            title: `${pendingBusinesses.length} business approval(s) pending`,
            detail: 'Review in Businesses',
            onClick: () => setActiveNav('businesses'),
          },
        ]
      : []),
    ...(pendingStudents.length > 0
      ? [
          {
            id: 'n-stud',
            title: `${pendingStudents.length} student verification(s) pending`,
            detail: 'Review in Students',
            onClick: () => setActiveNav('students'),
          },
        ]
      : []),
    ...(attentionProjects.length > 0
      ? [
          {
            id: 'n-proj',
            title: `${attentionProjects.length} project(s) need attention`,
            detail: 'Issue quote or assign student',
            onClick: () => setActiveNav('projects'),
          },
        ]
      : []),
  ];

  const navItems: SidebarItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'businesses', label: 'Businesses', icon: Store, badge: pendingBusinesses.length },
    { id: 'students', label: 'Students', icon: GraduationCap, badge: pendingStudents.length },
    { id: 'projects', label: 'Projects', icon: Briefcase, badge: attentionProjects.length },
    { id: 'transactions', label: 'Transactions', icon: DollarSign },
    { id: 'disputes', label: 'Disputes', icon: AlertTriangle, badge: openDisputes.length },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const pageTitles: Record<string, string> = {
    overview: 'Overview',
    businesses: 'Businesses',
    students: 'Students',
    projects: 'Projects',
    transactions: 'Transactions',
    disputes: 'Disputes',
    settings: 'Settings',
  };

  return (
    <DashboardShell
      workspaceLabel="Admin"
      pageTitle={pageTitles[activeNav] || 'Overview'}
      navItems={navItems}
      activeNav={activeNav}
      onSelectNav={setActiveNav}
      notifications={notifications}
    >
      {/* ================= OVERVIEW ================= */}
      {activeNav === 'overview' && metrics && (
        <div className="space-y-6">
          {/* Essential Action & Transaction Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Pending Businesses</p>
              <p className="text-xl font-semibold text-[#111827] mt-1">{pendingBusinesses.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Pending Students</p>
              <p className="text-xl font-semibold text-[#111827] mt-1">{pendingStudents.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Gross Volume</p>
              <p className="text-xl font-semibold text-[#111827] mt-1">
                {formatINR(metrics.totalTransactionVolume)}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Platform Commission (20%)</p>
              <p className="text-xl font-semibold text-emerald-700 mt-1">
                {formatINR(metrics.totalCommissionsEarned)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pending Business Approvals */}
            <div className="bg-white rounded-xl border border-[#E7E2D8]">
              <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Pending Business Approvals</h3>
                <button
                  type="button"
                  onClick={() => setActiveNav('businesses')}
                  className="text-xs font-medium text-[#D97706] hover:underline"
                >
                  View all
                </button>
              </div>
              {pendingBusinesses.length > 0 ? (
                <div className="divide-y divide-[#E7E2D8]">
                  {pendingBusinesses.map((biz) => (
                    <div key={biz.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                      <div>
                        <p className="font-medium text-[#111827]">{biz.name}</p>
                        <p className="text-[#64748B]">
                          {biz.category} · {biz.city}, {biz.state}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => handleUpdateBusinessStatus(biz.id, 'approved')}
                          className="px-2.5 py-1 rounded-md bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateBusinessStatus(biz.id, 'rejected')}
                          className="px-2.5 py-1 rounded-md border border-[#E7E2D8] text-rose-600 font-medium hover:bg-rose-50"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#64748B]">
                  No pending business approvals.
                </div>
              )}
            </div>

            {/* Pending Student Verifications */}
            <div className="bg-white rounded-xl border border-[#E7E2D8]">
              <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Pending Student Verifications</h3>
                <button
                  type="button"
                  onClick={() => setActiveNav('students')}
                  className="text-xs font-medium text-[#D97706] hover:underline"
                >
                  View all
                </button>
              </div>
              {pendingStudents.length > 0 ? (
                <div className="divide-y divide-[#E7E2D8]">
                  {pendingStudents.map((stud) => (
                    <div key={stud.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                      <div>
                        <p className="font-medium text-[#111827]">{stud.fullName}</p>
                        <p className="text-[#64748B]">{stud.collegeInstitution}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUpdateStudentVerification(stud.id, 'verified')}
                        className="px-2.5 py-1 rounded-md bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
                      >
                        Verify
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#64748B]">
                  No pending student verifications.
                </div>
              )}
            </div>
          </div>

          {/* Projects Requiring Attention & Open Disputes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-[#E7E2D8]">
              <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Projects Requiring Attention</h3>
                <button
                  type="button"
                  onClick={() => setActiveNav('projects')}
                  className="text-xs font-medium text-[#D97706] hover:underline"
                >
                  Manage
                </button>
              </div>
              {attentionProjects.length > 0 ? (
                <div className="divide-y divide-[#E7E2D8]">
                  {attentionProjects.map((proj) => (
                    <div key={proj.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                      <div>
                        <p className="font-medium text-[#111827]">{proj.title}</p>
                        <p className="text-[#64748B]">{proj.businessName}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowQuoteModal(proj);
                          setQuotePrice(proj.agreedPrice.toString());
                        }}
                        className="px-2.5 py-1 rounded-md border border-[#E7E2D8] text-[#111827] font-medium hover:bg-slate-50"
                      >
                        Quote / Assign
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#64748B]">
                  All active projects are assigned and on track.
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-[#E7E2D8]">
              <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Pending Disputes</h3>
                <button
                  type="button"
                  onClick={() => setActiveNav('disputes')}
                  className="text-xs font-medium text-[#D97706] hover:underline"
                >
                  Disputes
                </button>
              </div>
              {openDisputes.length > 0 ? (
                <div className="divide-y divide-[#E7E2D8]">
                  {openDisputes.map((d) => (
                    <div key={d.id} className="p-4 text-xs">
                      <p className="font-medium text-[#111827]">{d.reason}</p>
                      <p className="text-[#64748B] mt-0.5">{d.projectTitle}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#64748B]">Zero open disputes.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= BUSINESSES ================= */}
      {activeNav === 'businesses' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {(['all', 'pending', 'approved', 'suspended'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setBizFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize border transition-colors ${
                    bizFilter === f
                      ? 'bg-[#1E293B] text-white border-[#1E293B]'
                      : 'bg-white text-[#64748B] border-[#E7E2D8] hover:text-[#111827]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#64748B]">{filteredBusinesses.length} listing(s)</span>
          </div>

          <div className="bg-white rounded-xl border border-[#E7E2D8] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E7E2D8] text-[#64748B]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Business</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Location</th>
                    <th className="px-4 py-3 font-medium">Contact</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D8] text-[#111827]">
                  {filteredBusinesses.map((biz) => (
                    <tr key={biz.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium">
                        <div className="flex items-center gap-1.5">
                          <span>{biz.name}</span>
                          <Link
                            href={`/b/${biz.slug}`}
                            target="_blank"
                            aria-label={`Open ${biz.name} storefront`}
                            className="text-[#D97706]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#64748B]">{biz.category}</td>
                      <td className="px-4 py-3 text-[#64748B]">
                        {biz.city}, {biz.state}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#64748B]">
                        {biz.whatsapp || biz.phone}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge label={biz.status.replace('_', ' ')} tone={getStatusTone(biz.status)} />
                      </td>
                      <td className="px-4 py-3 text-right space-x-1.5">
                        {biz.status !== 'approved' ? (
                          <button
                            type="button"
                            onClick={() => handleUpdateBusinessStatus(biz.id, 'approved')}
                            className="px-2.5 py-1 rounded-md bg-[#D97706] text-white text-[11px] font-medium hover:bg-[#B45309]"
                          >
                            Approve
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleUpdateBusinessStatus(biz.id, 'suspended')}
                            className="px-2.5 py-1 rounded-md border border-[#E7E2D8] text-rose-600 text-[11px] font-medium hover:bg-rose-50"
                          >
                            Suspend
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= STUDENTS ================= */}
      {activeNav === 'students' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {(['all', 'pending', 'verified'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStudentFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize border transition-colors ${
                    studentFilter === f
                      ? 'bg-[#1E293B] text-white border-[#1E293B]'
                      : 'bg-white text-[#64748B] border-[#E7E2D8] hover:text-[#111827]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#64748B]">{filteredStudents.length} partner(s)</span>
          </div>

          <div className="bg-white rounded-xl border border-[#E7E2D8] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E7E2D8] text-[#64748B]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Student</th>
                    <th className="px-4 py-3 font-medium">Institution</th>
                    <th className="px-4 py-3 font-medium">Skills</th>
                    <th className="px-4 py-3 font-medium">Earnings</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D8] text-[#111827]">
                  {filteredStudents.map((stud) => (
                    <tr key={stud.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium">{stud.fullName}</td>
                      <td className="px-4 py-3 text-[#64748B]">
                        {stud.collegeInstitution} · {stud.course}
                      </td>
                      <td className="px-4 py-3 text-[#64748B]">{stud.skills.slice(0, 3).join(', ')}</td>
                      <td className="px-4 py-3 font-medium">{formatINR(stud.totalEarnings)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          label={stud.verificationStatus}
                          tone={getStatusTone(stud.verificationStatus)}
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        {stud.verificationStatus !== 'verified' ? (
                          <button
                            type="button"
                            onClick={() => handleUpdateStudentVerification(stud.id, 'verified')}
                            className="px-2.5 py-1 rounded-md bg-[#D97706] text-white text-[11px] font-medium hover:bg-[#B45309]"
                          >
                            Verify
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleUpdateStudentVerification(stud.id, 'unverified')}
                            className="px-2.5 py-1 rounded-md border border-[#E7E2D8] text-[#64748B] text-[11px] font-medium hover:bg-slate-50"
                          >
                            Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= PROJECTS ================= */}
      {activeNav === 'projects' && (
        <div className="space-y-4">
          {projects.map((proj) => (
            <div key={proj.id} className="bg-white rounded-xl border border-[#E7E2D8] p-5 space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] text-[#64748B]">{proj.serviceCategory}</p>
                  <h4 className="text-sm font-semibold text-[#111827] mt-0.5">{proj.title}</h4>
                  <p className="text-[#64748B] mt-0.5">
                    Business: {proj.businessName} · Partner: {proj.assignedStudentName || 'Unassigned'}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-[#111827]">{formatINR(proj.agreedPrice)}</span>
                  <StatusBadge label={proj.status.replace('_', ' ')} tone={getStatusTone(proj.status)} />
                </div>
              </div>

              <p className="text-[#64748B] bg-[#FAF7F2] p-3 rounded-lg border border-[#E7E2D8]">{proj.description}</p>

              <div className="pt-1 flex items-center justify-between">
                <span className="text-[11px] text-[#64748B]">
                  {proj.milestones.length} milestone(s) · {proj.deliverables.length} deliverable(s)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowQuoteModal(proj);
                    setQuotePrice(proj.agreedPrice.toString());
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-medium hover:bg-[#1E293B]"
                >
                  Issue Quote & Assign
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= TRANSACTIONS ================= */}
      {activeNav === 'transactions' && (
        <div className="bg-white rounded-xl border border-[#E7E2D8] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111827]">20% Commission Ledger</span>
            <span className="text-[#64748B]">{transactions.length} transaction(s)</span>
          </div>
          {transactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E7E2D8] text-[#64748B]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Reference</th>
                    <th className="px-4 py-3 font-medium">Business</th>
                    <th className="px-4 py-3 font-medium">Student</th>
                    <th className="px-4 py-3 font-medium">Gross</th>
                    <th className="px-4 py-3 font-medium">Fee (20%)</th>
                    <th className="px-4 py-3 font-medium">Student (80%)</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D8] text-[#111827]">
                  {transactions.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-mono text-[11px] text-[#64748B]">{t.providerReference}</td>
                      <td className="px-4 py-3 font-medium">{t.businessName}</td>
                      <td className="px-4 py-3 text-[#64748B]">{t.studentName || '—'}</td>
                      <td className="px-4 py-3 font-medium">{formatINR(t.grossAmount)}</td>
                      <td className="px-4 py-3 text-[#D97706] font-medium">{formatINR(t.commissionAmount)}</td>
                      <td className="px-4 py-3 text-emerald-700 font-medium">{formatINR(t.studentGrossShare)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge label={t.settlementStatus || 'settled'} tone="success" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-[#64748B]">No transactions recorded yet.</div>
          )}
        </div>
      )}

      {/* ================= DISPUTES ================= */}
      {activeNav === 'disputes' && (
        <div className="space-y-4">
          {disputes.length > 0 ? (
            <div className="bg-white rounded-xl border border-[#E7E2D8] divide-y divide-[#E7E2D8]">
              {disputes.map((d) => (
                <div key={d.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-medium text-[#111827]">{d.reason}</p>
                    <p className="text-[#64748B]">{d.projectTitle}</p>
                  </div>
                  <StatusBadge label={d.status} tone={getStatusTone(d.status)} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={CheckCircle2}
              title="Zero open disputes"
              description="All active milestones and deliverables are proceeding without open claims."
            />
          )}
        </div>
      )}

      {/* ================= SETTINGS ================= */}
      {activeNav === 'settings' && (
        <div className="bg-white rounded-xl border border-[#E7E2D8] p-6 max-w-2xl space-y-4 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-[#111827]">Platform Configuration</h2>
            <p className="text-[#64748B] mt-0.5">Core marketplace governance parameters.</p>
          </div>
          <div className="divide-y divide-[#E7E2D8] border-t border-[#E7E2D8]">
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Platform Commission Rate</p>
                <p className="text-[#64748B]">Applied to completed student transformation projects</p>
              </div>
              <span className="font-semibold text-[#111827]">20.0%</span>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Platform Scope</p>
                <p className="text-[#64748B]">Supported regions and currencies</p>
              </div>
              <span className="text-[#64748B]">Global (All Countries &amp; Regions)</span>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Administrator</p>
                <p className="text-[#64748B]">{user?.email || 'admin@onver.in'}</p>
              </div>
              <StatusBadge label="Super Admin" tone="info" />
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: ISSUE QUOTATION & ASSIGN ================= */}
      <Modal
        open={!!showQuoteModal}
        onClose={() => setShowQuoteModal(null)}
        title="Quotation & Student Assignment"
        subtitle={showQuoteModal ? `${showQuoteModal.title} · ${showQuoteModal.businessName}` : undefined}
      >
        <form onSubmit={handleCreateQuotation} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#111827] mb-1">Total Price (₹)</label>
              <input
                type="number"
                required
                value={quotePrice}
                onChange={(e) => setQuotePrice(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#111827] mb-1">Timeline (Days)</label>
              <input
                type="number"
                required
                value={quoteDays}
                onChange={(e) => setQuoteDays(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-[#111827] mb-1">Assign Student Partner</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            >
              <option value="">Select a student partner...</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullName} ({s.collegeInstitution})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium text-[#111827] mb-1">Scope Summary</label>
            <textarea
              rows={3}
              placeholder="Outline deliverables and expectations..."
              value={quoteScope}
              onChange={(e) => setQuoteScope(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            />
          </div>

          <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8] text-[#64748B]">
            20% ONVER fee: <strong className="text-[#111827]">{formatINR(Math.round(Number(quotePrice) * 0.2))}</strong> ·
            80% student payout: <strong className="text-[#111827]">{formatINR(Math.round(Number(quotePrice) * 0.8))}</strong>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowQuoteModal(null)}
              className="px-4 py-2 rounded-lg border border-[#E7E2D8] font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
            >
              Issue Quotation
            </button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
