'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/data-store';
import { StudentProfile, Project, Transaction } from '@/types';
import { formatINR, formatDate } from '@/lib/utils';
import { DashboardShell, NotificationItem, SidebarItem } from '@/components/dashboard/DashboardShell';
import { StatusBadge, getStatusTone, EmptyState, Modal } from '@/components/dashboard/DashboardUI';
import { ImageUploader } from '@/components/media/ImageUploader';
import { DashboardVisualBanner } from '@/components/dashboard/DashboardVisualBanner';
import {
  LayoutDashboard,
  Search,
  FileText,
  Briefcase,
  FolderOpen,
  DollarSign,
  Settings,
  Upload,
  MessageSquare,
  Plus,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

export default function StudentDashboardPage() {
  const { user } = useAuth();

  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [assignedProjects, setAssignedProjects] = useState<Project[]>([]);
  const [openProjects, setOpenProjects] = useState<Project[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeNav, setActiveNav] = useState<string>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Modals
  const [showSubmitModal, setShowSubmitModal] = useState<{ projectId: string; milestoneId?: string } | null>(null);
  const [delivTitle, setDelivTitle] = useState('');
  const [delivDesc, setDelivDesc] = useState('');
  const [delivUrl, setDelivUrl] = useState('');

  const [showApplyModal, setShowApplyModal] = useState<Project | null>(null);
  const [proposalText, setProposalText] = useState('');
  const [proposedDays, setProposedDays] = useState('7');
  const [proposedAmount, setProposedAmount] = useState('');

  const [selectedProjectForChat, setSelectedProjectForChat] = useState<Project | null>(null);
  const [newMsg, setNewMsg] = useState('');

  const refreshData = () => {
    try {
      const stud = user?.studentId
        ? dataStore.getStudentById(user.studentId)
        : dataStore.getStudents()[0];

      if (stud) {
        setStudent(stud);
        setAssignedProjects(dataStore.getProjectsByStudent(stud.id));
        setOpenProjects(dataStore.getOpenProjects());
        setTransactions(dataStore.getTransactions().filter((t) => t.studentId === stud.id));
      }
    } catch (err) {
      console.error('Failed to load student workspace:', err);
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
          <p>Loading partner workspace...</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] p-6 sm:p-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <DashboardVisualBanner
            roleLabel="Partner Studio"
            slides={[
              {
                badge: 'Join Global Network',
                headline: 'Work with real businesses.',
                highlight: 'Keep 80% of every project.',
                subtext: 'Create your freelancer or student partner profile to apply for digital transformation projects worldwide.',
                image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Create Partner Profile',
                onCta: () => { window.location.href = '/register?role=student_partner'; },
              },
            ]}
            showcaseCards={[
              { title: 'Global Clients', tag: 'Remote', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80' },
              { title: '80% Payout', tag: 'Fair Split', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80' },
              { title: 'Portfolio', tag: 'Verified', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80' },
            ]}
          />
          <EmptyState
            icon={Briefcase}
            title="No partner profile yet"
            description="Complete your freelancer or student partner registration to browse projects and track earnings."
            action={
              <a
                href="/register?role=student_partner"
                className="inline-block px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
              >
                Create Partner Profile
              </a>
            }
          />
        </div>
      </div>
    );
  }

  const handleSubmitDeliverable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showSubmitModal || !delivTitle.trim()) return;
    if (delivUrl && !/^https?:\/\/.+/.test(delivUrl)) {
      setStatusMessage('Deliverable link must start with http:// or https://');
      return;
    }

    dataStore.submitDeliverable(showSubmitModal.projectId, {
      studentId: student.id,
      milestoneId: showSubmitModal.milestoneId,
      title: delivTitle.trim(),
      description: delivDesc.trim(),
      externalUrl: delivUrl.trim() || undefined,
    });

    setDelivTitle('');
    setDelivDesc('');
    setDelivUrl('');
    setShowSubmitModal(null);
    setStatusMessage('Deliverable submitted for business review.');
    refreshData();
  };

  const handleApplyToProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showApplyModal || !proposalText.trim()) return;

    dataStore.assignStudentToProject(showApplyModal.id, student.id, student.fullName);
    setStatusMessage('Application submitted. You have been assigned to this project.');
    setShowApplyModal(null);
    setProposalText('');
    setActiveNav('active');
    refreshData();
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectForChat || !newMsg.trim()) return;

    dataStore.addProjectMessage(selectedProjectForChat.id, {
      senderId: user?.id || student.userId,
      senderName: student.fullName,
      senderRole: 'student_partner',
      message: newMsg.trim(),
    });

    setNewMsg('');
    refreshData();
    const updated = dataStore.getProjectById(selectedProjectForChat.id);
    if (updated) setSelectedProjectForChat(updated);
  };

  const activeWorkProjects = assignedProjects.filter((p) => p.status !== 'completed' && p.status !== 'cancelled');
  const pendingApplications = assignedProjects.filter((p) => p.status === 'assigned' && !p.quotation?.isAccepted);
  const pendingSubmissions = assignedProjects.reduce(
    (acc, p) => acc + p.milestones.filter((m) => m.status === 'pending' || m.status === 'in_progress').length,
    0
  );
  const revisionAlerts = assignedProjects.filter((p) => p.status === 'revision_requested');

  const notifications: NotificationItem[] = [
    ...revisionAlerts.map((p) => ({
      id: `rev-${p.id}`,
      title: 'Revision requested',
      detail: p.title,
      onClick: () => setActiveNav('active'),
    })),
    ...(openProjects.length > 0
      ? [
          {
            id: 'open-proj',
            title: `${openProjects.length} open business request(s)`,
            detail: 'Browse Find Projects to apply',
            onClick: () => setActiveNav('find'),
          },
        ]
      : []),
  ];

  const navItems: SidebarItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'find', label: 'Find Projects', icon: Search, badge: openProjects.length },
    { id: 'applications', label: 'My Applications', icon: FileText, badge: pendingApplications.length },
    { id: 'active', label: 'Active Projects', icon: Briefcase, badge: activeWorkProjects.length },
    { id: 'portfolio', label: 'Portfolio', icon: FolderOpen },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const pageTitles: Record<string, string> = {
    overview: 'Overview',
    find: 'Find Projects',
    applications: 'My Applications',
    active: 'Active Projects',
    portfolio: 'Portfolio',
    earnings: 'Earnings',
    settings: 'Settings',
  };

  return (
    <DashboardShell
      workspaceLabel="Student"
      pageTitle={pageTitles[activeNav] || 'Overview'}
      navItems={navItems}
      activeNav={activeNav}
      onSelectNav={setActiveNav}
      notifications={notifications}
      headerActions={
        <button
          type="button"
          onClick={() => setActiveNav('find')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D97706] text-white text-xs font-medium hover:bg-[#B45309]"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Find Projects</span>
        </button>
      }
    >
      {statusMessage && (
        <div className="mb-5 px-4 py-2.5 rounded-lg bg-white border border-[#E7E2D8] text-xs text-[#111827] flex items-center justify-between">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-[#64748B] hover:text-[#111827] font-medium"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ================= OVERVIEW ================= */}
      {activeNav === 'overview' && (
        <div className="space-y-6">
          <DashboardVisualBanner
            roleLabel="Partner Studio"
            slides={[
              {
                badge: 'Projects',
                headline: 'Real local clients.',
                highlight: '80% direct payout.',
                subtext: 'Deliver websites, branding, and photography for local businesses worldwide.',
                image:
                  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Browse Open Projects',
                onCta: () => setActiveNav('find'),
              },
              {
                badge: 'Portfolio',
                headline: 'Build verified proof',
                highlight: 'while in college.',
                subtext: 'Upload screenshots, submit milestone previews, and earn client ratings for your CV.',
                image:
                  student.portfolioImages?.[0] ||
                  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Update Portfolio',
                onCta: () => setActiveNav('portfolio'),
              },
            ]}
            showcaseCards={[
              {
                title: 'Local Shops',
                tag: `${openProjects.length} Open`,
                image:
                  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
              },
              {
                title: 'Active Work',
                tag: `${activeWorkProjects.length} Active`,
                image:
                  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
              },
              {
                title: 'Payouts',
                tag: formatINR(student.totalEarnings),
                image:
                  student.portfolioImages?.[0] ||
                  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
              },
            ]}
          />

          <div className="bg-white rounded-xl border border-[#E7E2D8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold text-[#111827]">{student.fullName}</h2>
                <StatusBadge
                  label={student.verificationStatus === 'verified' ? 'Verified Partner' : student.verificationStatus}
                  tone={getStatusTone(student.verificationStatus)}
                />
              </div>
              <p className="text-xs text-[#64748B]">
                {student.collegeInstitution} · {student.course} ({student.academicYear})
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-[11px] text-[#64748B]">Net Earnings</p>
              <p className="text-lg font-semibold text-[#111827]">{formatINR(student.totalEarnings)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#64748B]">Available Projects</p>
                <p className="text-xl font-semibold text-[#111827] mt-0.5">{openProjects.length}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNav('find')}
                className="text-xs font-medium text-[#D97706] hover:underline"
              >
                Browse
              </button>
            </div>

            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#64748B]">Active Projects</p>
                <p className="text-xl font-semibold text-[#111827] mt-0.5">{activeWorkProjects.length}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNav('active')}
                className="text-xs font-medium text-[#D97706] hover:underline"
              >
                Open
              </button>
            </div>

            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#64748B]">Pending Submissions</p>
                <p className="text-xl font-semibold text-[#111827] mt-0.5">{pendingSubmissions}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNav('active')}
                className="text-xs font-medium text-[#D97706] hover:underline"
              >
                Submit
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E7E2D8]">
            <div className="px-5 py-3.5 border-b border-[#E7E2D8] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#111827]">Recent Activity</h3>
              <button
                type="button"
                onClick={() => setActiveNav('active')}
                className="text-xs font-medium text-[#D97706] hover:underline"
              >
                View all
              </button>
            </div>

            {assignedProjects.length > 0 ? (
              <div className="divide-y divide-[#E7E2D8]">
                {assignedProjects.slice(0, 4).map((proj) => (
                  <div key={proj.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#111827]">{proj.title}</p>
                      <p className="text-xs text-[#64748B]">
                        {proj.businessName} · Payout {formatINR(proj.studentShare)}
                      </p>
                    </div>
                    <StatusBadge label={proj.status.replace('_', ' ')} tone={getStatusTone(proj.status)} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-[#64748B]">
                No recent project activity. Browse Find Projects to submit a proposal.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= FIND PROJECTS ================= */}
      {activeNav === 'find' && (
        <div className="space-y-4">
          <p className="text-xs text-[#64748B]">
            Open service requests from local businesses. Student partners receive 80% of the agreed project fee.
          </p>

          {openProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {openProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white rounded-xl border border-[#E7E2D8] p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge label={proj.serviceCategory} tone="info" />
                      <span className="text-xs font-semibold text-[#111827]">{formatINR(proj.agreedPrice)}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#111827]">{proj.title}</h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">{proj.description}</p>
                    <p className="text-[11px] text-[#64748B]">Client: {proj.businessName}</p>
                  </div>

                  <div className="pt-3 border-t border-[#E7E2D8] flex items-center justify-between text-xs">
                    <span className="font-medium text-emerald-700">
                      Your share (80%): {formatINR(Math.round(proj.agreedPrice * 0.8))}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowApplyModal(proj);
                        setProposedAmount(proj.agreedPrice.toString());
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Search}
              title="No open requests right now"
              description="Check back soon for new digital transformation requests from local businesses."
            />
          )}
        </div>
      )}

      {/* ================= MY APPLICATIONS ================= */}
      {activeNav === 'applications' && (
        <div className="space-y-4">
          <p className="text-xs text-[#64748B]">Proposals and assigned projects awaiting client scope approval.</p>
          {pendingApplications.length > 0 ? (
            <div className="bg-white rounded-xl border border-[#E7E2D8] divide-y divide-[#E7E2D8]">
              {pendingApplications.map((proj) => (
                <div key={proj.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="text-sm font-medium text-[#111827]">{proj.title}</p>
                    <p className="text-[#64748B] mt-0.5">
                      {proj.businessName} · Share {formatINR(proj.studentShare)}
                    </p>
                  </div>
                  <StatusBadge label="Awaiting Scope Approval" tone="warning" />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FileText}
              title="No pending applications"
              description="Apply to an available project in Find Projects to see it tracked here."
              action={
                <button
                  type="button"
                  onClick={() => setActiveNav('find')}
                  className="px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium"
                >
                  Find Projects
                </button>
              }
            />
          )}
        </div>
      )}

      {/* ================= ACTIVE PROJECTS ================= */}
      {activeNav === 'active' && (
        <div className="space-y-5">
          {assignedProjects.length > 0 ? (
            assignedProjects.map((proj) => (
              <div key={proj.id} className="bg-white rounded-xl border border-[#E7E2D8] p-5 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E7E2D8]">
                  <div>
                    <p className="text-[11px] font-medium text-[#64748B]">{proj.serviceCategory}</p>
                    <h3 className="text-base font-semibold text-[#111827] mt-0.5">{proj.title}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Client: {proj.businessName} · Target: {proj.targetCompletionDate || 'Flexible'}
                    </p>
                  </div>
                  <StatusBadge label={proj.status.replace('_', ' ')} tone={getStatusTone(proj.status)} />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                    <span className="text-[#64748B]">Project Value</span>
                    <p className="font-semibold text-[#111827] mt-0.5">{formatINR(proj.agreedPrice)}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                    <span className="text-[#64748B]">Your Share (80%)</span>
                    <p className="font-semibold text-[#111827] mt-0.5">{formatINR(proj.studentShare)}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                    <span className="text-[#64748B]">Platform Fee (20%)</span>
                    <p className="font-semibold text-[#111827] mt-0.5">{formatINR(proj.platformFee)}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
                    <span className="text-[#64748B]">Quotation</span>
                    <p className="font-semibold text-[#111827] mt-0.5">
                      {proj.quotation?.isAccepted ? 'Approved' : 'Pending'}
                    </p>
                  </div>
                </div>

                {proj.milestones.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-[#111827]">Milestones</h4>
                    <div className="divide-y divide-[#E7E2D8] border border-[#E7E2D8] rounded-lg">
                      {proj.milestones.map((ms) => (
                        <div
                          key={ms.id}
                          className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <p className="font-medium text-[#111827]">{ms.title}</p>
                            <p className="text-[#64748B]">{ms.description}</p>
                            <p className="text-[11px] text-[#64748B] mt-0.5">
                              Due {ms.dueDate} · {formatINR(ms.amount)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <StatusBadge label={ms.status} tone={getStatusTone(ms.status)} />
                            {ms.status !== 'approved' && ms.status !== 'completed' && (
                              <button
                                type="button"
                                onClick={() => setShowSubmitModal({ projectId: proj.id, milestoneId: ms.id })}
                                className="px-3 py-1.5 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309] inline-flex items-center gap-1"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                <span>Submit</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {proj.revisionRequests.length > 0 && (
                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                      <AlertCircle className="w-4 h-4 text-amber-700" />
                      <span>Revision Feedback</span>
                    </div>
                    {proj.revisionRequests.map((rev) => (
                      <p key={rev.id} className="text-amber-800">
                        {rev.feedback}{' '}
                        <span className="text-amber-700/70 text-[11px]">({formatDate(rev.requestedAt)})</span>
                      </p>
                    ))}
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
                      onClick={() => setShowSubmitModal({ projectId: proj.id })}
                      className="px-3.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-medium hover:bg-[#1E293B] inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Submit Deliverable</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <EmptyState
              icon={Briefcase}
              title="No active projects"
              description="Apply to an open business request to start building deliverables."
              action={
                <button
                  type="button"
                  onClick={() => setActiveNav('find')}
                  className="px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-medium"
                >
                  Find Projects
                </button>
              }
            />
          )}
        </div>
      )}

      {/* ================= PORTFOLIO ================= */}
      {activeNav === 'portfolio' && (
        <div className="bg-white rounded-xl border border-[#E7E2D8] p-6 max-w-2xl space-y-5 text-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#111827]">{student.fullName}</h2>
              <p className="text-[#64748B] mt-0.5">
                {student.collegeInstitution} · {student.course}
              </p>
            </div>
            <StatusBadge
              label={student.verificationStatus}
              tone={getStatusTone(student.verificationStatus)}
            />
          </div>

          <div className="pt-4 border-t border-[#E7E2D8] space-y-3">
            <div>
              <span className="text-[#64748B]">Skills</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {student.skills.map((s, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#E7E2D8] text-[#111827] font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[#64748B]">Bio</span>
              <p className="text-[#111827] mt-1 leading-relaxed">{student.bio}</p>
            </div>

            {student.portfolioUrl && (
              <div>
                <span className="text-[#64748B]">Portfolio URL</span>
                <a
                  href={student.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 text-[#D97706] hover:underline flex items-center gap-1 font-medium"
                >
                  <span>{student.portfolioUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            {/* Profile & Portfolio Media Upload */}
            <div className="pt-4 border-t border-[#E7E2D8] space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-[#111827]">Profile & Portfolio Media</h3>
                <p className="text-[11px] text-[#64748B]">Upload your profile photo and featured project screenshot.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ImageUploader
                  label="Profile Photo"
                  value={student.avatarUrl}
                  folder="avatars"
                  aspectClass="h-28"
                  onChange={(url) => {
                    dataStore.updateStudentProfile(student.id, { avatarUrl: url });
                    setStatusMessage('Profile photo updated.');
                    refreshData();
                  }}
                />
                <ImageUploader
                  label="Portfolio Project Screenshot"
                  value={student.portfolioImages?.[0]}
                  folder="portfolio"
                  aspectClass="h-28"
                  onChange={(url) => {
                    const nextImgs = url ? [url] : [];
                    dataStore.updateStudentProfile(student.id, { portfolioImages: nextImgs });
                    setStatusMessage('Portfolio screenshot updated.');
                    refreshData();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= EARNINGS ================= */}
      {activeNav === 'earnings' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Total Payout Received</p>
              <p className="text-xl font-semibold text-[#111827] mt-1">{formatINR(student.totalEarnings)}</p>
            </div>
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Completed Projects</p>
              <p className="text-xl font-semibold text-[#111827] mt-1">{student.totalCompletedProjects}</p>
            </div>
            <div className="bg-white rounded-xl border border-[#E7E2D8] p-4">
              <p className="text-xs text-[#64748B]">Client Rating</p>
              <p className="text-xl font-semibold text-[#111827] mt-1">{student.rating} / 5.0</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E7E2D8] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E7E2D8] text-xs font-semibold text-[#111827]">
              Settlement Ledger
            </div>
            {transactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF7F2] border-b border-[#E7E2D8] text-[#64748B]">
                    <tr>
                      <th className="px-4 py-3 font-medium">Reference</th>
                      <th className="px-4 py-3 font-medium">Project</th>
                      <th className="px-4 py-3 font-medium">Gross</th>
                      <th className="px-4 py-3 font-medium">Fee (20%)</th>
                      <th className="px-4 py-3 font-medium">Net (80%)</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E2D8] text-[#111827]">
                    {transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-mono text-[11px] text-[#64748B]">{t.providerReference}</td>
                        <td className="px-4 py-3 font-medium">{t.projectTitle}</td>
                        <td className="px-4 py-3">{formatINR(t.grossAmount)}</td>
                        <td className="px-4 py-3 text-[#64748B]">{formatINR(t.commissionAmount)}</td>
                        <td className="px-4 py-3 font-semibold text-emerald-700">{formatINR(t.studentGrossShare)}</td>
                        <td className="px-4 py-3">
                          <StatusBadge label={t.status} tone={getStatusTone(t.status)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-[#64748B]">No settled transactions yet.</div>
            )}
          </div>
        </div>
      )}

      {/* ================= SETTINGS ================= */}
      {activeNav === 'settings' && (
        <div className="bg-white rounded-xl border border-[#E7E2D8] p-6 max-w-2xl space-y-4 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-[#111827]">Account Settings</h2>
            <p className="text-[#64748B] mt-0.5">Student verification and availability details.</p>
          </div>
          <div className="divide-y divide-[#E7E2D8] border-t border-[#E7E2D8]">
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Academic Verification</p>
                <p className="text-[#64748B]">{student.collegeInstitution}</p>
              </div>
              <StatusBadge
                label={student.verificationStatus}
                tone={getStatusTone(student.verificationStatus)}
              />
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Availability</p>
                <p className="text-[#64748B]">Open for local business transformation projects</p>
              </div>
              <StatusBadge
                label={student.isAvailable ? 'Available' : 'Busy'}
                tone={student.isAvailable ? 'success' : 'neutral'}
              />
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">Account Email</p>
                <p className="text-[#64748B]">{user?.email || student.email}</p>
              </div>
              <span className="text-[#64748B]">Student Partner</span>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODALS ================= */}
      <Modal
        open={!!showSubmitModal}
        onClose={() => setShowSubmitModal(null)}
        title="Submit Deliverable"
        subtitle="Provide a staging or preview link for client review."
      >
        <form onSubmit={handleSubmitDeliverable} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#111827] mb-1">Deliverable Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Storefront Preview"
              value={delivTitle}
              onChange={(e) => setDelivTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
            />
          </div>
          <div>
            <label className="block font-medium text-[#111827] mb-1">Preview / Staging URL *</label>
            <input
              type="url"
              required
              placeholder="https://..."
              value={delivUrl}
              onChange={(e) => setDelivUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
            />
          </div>
          <div>
            <label className="block font-medium text-[#111827] mb-1">Notes</label>
            <textarea
              rows={3}
              value={delivDesc}
              onChange={(e) => setDelivDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowSubmitModal(null)}
              className="px-4 py-2 rounded-lg border border-[#E7E2D8] font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
            >
              Submit Work
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={!!showApplyModal}
        onClose={() => setShowApplyModal(null)}
        title={showApplyModal ? `Apply: ${showApplyModal.title}` : 'Apply'}
        subtitle={
          showApplyModal ? `${showApplyModal.businessName} · Budget ${formatINR(showApplyModal.agreedPrice)}` : undefined
        }
      >
        <form onSubmit={handleApplyToProject} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#111827] mb-1">Proposal / Approach *</label>
            <textarea
              rows={4}
              required
              placeholder="Outline your plan and relevant experience..."
              value={proposalText}
              onChange={(e) => setProposalText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#111827] mb-1">Estimated Days</label>
              <input
                type="number"
                value={proposedDays}
                onChange={(e) => setProposedDays(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#111827] mb-1">Proposed Amount (₹)</label>
              <input
                type="number"
                value={proposedAmount}
                onChange={(e) => setProposedAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8]"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowApplyModal(null)}
              className="px-4 py-2 rounded-lg border border-[#E7E2D8] font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white font-medium hover:bg-[#B45309]"
            >
              Submit Proposal
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={!!selectedProjectForChat}
        onClose={() => setSelectedProjectForChat(null)}
        title={selectedProjectForChat?.title || 'Client Messages'}
        subtitle={selectedProjectForChat ? `Client: ${selectedProjectForChat.businessName}` : undefined}
      >
        <div className="flex flex-col h-80">
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {selectedProjectForChat && selectedProjectForChat.messages.length > 0 ? (
              selectedProjectForChat.messages.map((m) => {
                const isMe = m.senderRole === 'student_partner';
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
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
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
    </DashboardShell>
  );
}
