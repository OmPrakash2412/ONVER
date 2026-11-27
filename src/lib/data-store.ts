'use client';

import {
  Business,
  CatalogueItem,
  StudentProfile,
  ServiceCategory,
  Project,
  Transaction,
  CustomerEnquiry,
  Dispute,
  UserProfile,
  ProjectStatus,
  MilestoneStatus,
  StudentVerificationStatus,
  EnquiryStatus,
} from '@/types';
import {
  INITIAL_BUSINESSES,
  INITIAL_CATALOGUE,
  INITIAL_CATEGORIES,
  INITIAL_SERVICES,
  INITIAL_STUDENTS,
  INITIAL_PROJECTS,
  INITIAL_TRANSACTIONS,
  INITIAL_ENQUIRIES,
  INITIAL_DISPUTES,
  INITIAL_USERS,
} from './mock-data';

const LEGACY_STORAGE_PREFIX = 'onver_platform_';
const STORAGE_KEY_PREFIX = 'onver_global_v1_';

// One-time cleanup of pre-existing demo/legacy localStorage keys in browser
if (typeof window !== 'undefined') {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(LEGACY_STORAGE_PREFIX)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Ignore storage access errors
  }
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const data = localStorage.getItem(STORAGE_KEY_PREFIX + key);
    return data ? JSON.parse(data) : fallback;
  } catch (e) {
    console.error(`Failed to load ${key} from storage:`, e);
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(data));
    window.dispatchEvent(new Event('onver_storage_update'));
  } catch (e) {
    console.error(`Failed to save ${key} to storage:`, e);
  }
}

class DataStoreService {
  // Businesses
  getBusinesses(): Business[] {
    return loadFromStorage<Business[]>('businesses', INITIAL_BUSINESSES);
  }

  getApprovedBusinesses(): Business[] {
    return this.getBusinesses().filter((b) => b.status === 'approved');
  }

  getBusinessById(id: string): Business | undefined {
    return this.getBusinesses().find((b) => b.id === id);
  }

  getBusinessBySlug(slug: string): Business | undefined {
    return this.getBusinesses().find((b) => b.slug === slug);
  }

  getBusinessByOwnerId(ownerId: string): Business | undefined {
    return this.getBusinesses().find((b) => b.ownerId === ownerId);
  }

  createBusiness(businessData: Omit<Business, 'id' | 'createdAt' | 'updatedAt' | 'totalViews' | 'totalQrScans'>): Business {
    const businesses = this.getBusinesses();

    // Ensure slug uniqueness — append timestamp suffix if slug already exists
    let slug = businessData.slug;
    const slugExists = businesses.some((b) => b.slug === slug);
    if (slugExists) {
      slug = `${slug}-${Date.now()}`;
    }

    const newBusiness: Business = {
      ...businessData,
      slug,
      id: `biz-${Date.now()}`,
      totalViews: 0,
      totalQrScans: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    businesses.unshift(newBusiness);
    saveToStorage('businesses', businesses);
    return newBusiness;
  }

  updateBusiness(id: string, updates: Partial<Business>): Business {
    const businesses = this.getBusinesses();
    const index = businesses.findIndex((b) => b.id === id);
    if (index === -1) throw new Error('Business not found');

    const updated = {
      ...businesses[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    businesses[index] = updated;
    saveToStorage('businesses', businesses);
    return updated;
  }

  updateBusinessStatus(id: string, status: Business['status'], rejectionReason?: string): Business {
    return this.updateBusiness(id, {
      status,
      rejectionReason: status === 'rejected' ? rejectionReason : undefined,
      approvedAt: status === 'approved' ? new Date().toISOString() : undefined,
    });
  }

  recordBusinessView(slug: string): void {
    const business = this.getBusinessBySlug(slug);
    if (business) {
      this.updateBusiness(business.id, { totalViews: (business.totalViews || 0) + 1 });
    }
  }

  recordQrScan(businessId: string): void {
    const business = this.getBusinessById(businessId);
    if (business) {
      this.updateBusiness(business.id, { totalQrScans: (business.totalQrScans || 0) + 1 });
    }
  }

  // Catalogue
  getCatalogue(): CatalogueItem[] {
    return loadFromStorage<CatalogueItem[]>('catalogue', INITIAL_CATALOGUE);
  }

  getCatalogueByBusiness(businessId: string): CatalogueItem[] {
    return this.getCatalogue().filter((item) => item.businessId === businessId);
  }

  addCatalogueItem(item: Omit<CatalogueItem, 'id' | 'createdAt'>): CatalogueItem {
    const catalogue = this.getCatalogue();
    const newItem: CatalogueItem = {
      ...item,
      id: `item-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    catalogue.unshift(newItem);
    saveToStorage('catalogue', catalogue);
    return newItem;
  }

  updateCatalogueItem(id: string, updates: Partial<CatalogueItem>): CatalogueItem {
    const catalogue = this.getCatalogue();
    const index = catalogue.findIndex((i) => i.id === id);
    if (index === -1) throw new Error('Catalogue item not found');
    const updated = { ...catalogue[index], ...updates };
    catalogue[index] = updated;
    saveToStorage('catalogue', catalogue);
    return updated;
  }

  deleteCatalogueItem(id: string): void {
    const catalogue = this.getCatalogue().filter((i) => i.id !== id);
    saveToStorage('catalogue', catalogue);
  }

  // Categories & Services
  getCategories() {
    return loadFromStorage('categories', INITIAL_CATEGORIES);
  }

  getServices(): ServiceCategory[] {
    return loadFromStorage<ServiceCategory[]>('services', INITIAL_SERVICES);
  }

  // Students
  getStudents(): StudentProfile[] {
    return loadFromStorage<StudentProfile[]>('students', INITIAL_STUDENTS);
  }

  getStudentById(id: string): StudentProfile | undefined {
    return this.getStudents().find((s) => s.id === id);
  }

  getStudentByUserId(userId: string): StudentProfile | undefined {
    return this.getStudents().find((s) => s.userId === userId);
  }

  registerStudent(data: Omit<StudentProfile, 'id' | 'createdAt' | 'rating' | 'totalCompletedProjects' | 'totalEarnings'>): StudentProfile {
    const students = this.getStudents();
    const newStudent: StudentProfile = {
      ...data,
      id: `stud-${Date.now()}`,
      rating: 5.0,
      totalCompletedProjects: 0,
      totalEarnings: 0,
      createdAt: new Date().toISOString(),
    };
    students.unshift(newStudent);
    saveToStorage('students', students);
    return newStudent;
  }

  updateStudentVerification(id: string, status: StudentVerificationStatus): StudentProfile {
    const students = this.getStudents();
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Student not found');
    const updated = {
      ...students[index],
      verificationStatus: status,
      verifiedAt: status === 'verified' ? new Date().toISOString() : students[index].verifiedAt,
    };
    students[index] = updated;
    saveToStorage('students', students);
    return updated;
  }

  updateStudentProfile(id: string, updates: Partial<StudentProfile>): StudentProfile {
    const students = this.getStudents();
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Student not found');
    const updated = { ...students[index], ...updates };
    students[index] = updated;
    saveToStorage('students', students);
    return updated;
  }

  // Projects & Workflow
  getProjects(): Project[] {
    return loadFromStorage<Project[]>('projects', INITIAL_PROJECTS);
  }

  getProjectById(id: string): Project | undefined {
    return this.getProjects().find((p) => p.id === id);
  }

  getProjectsByBusiness(businessId: string): Project[] {
    return this.getProjects().filter((p) => p.businessId === businessId);
  }

  getProjectsByStudent(studentId: string): Project[] {
    return this.getProjects().filter((p) => p.assignedStudentId === studentId);
  }

  getOpenProjects(): Project[] {
    return this.getProjects().filter((p) => !p.assignedStudentId && p.status === 'requested');
  }

  requestProject(data: {
    businessId: string;
    businessName: string;
    serviceCategory: string;
    title: string;
    description: string;
    budget: number;
    currencyCode?: string;
    targetDate?: string;
  }): Project {
    const projects = this.getProjects();
    const agreedPrice = data.budget;
    const commissionPct = 20.0;
    const platformFee = Math.round(agreedPrice * (commissionPct / 100));
    const studentShare = agreedPrice - platformFee;

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      businessId: data.businessId,
      businessName: data.businessName,
      serviceCategory: data.serviceCategory,
      title: data.title,
      description: data.description,
      status: 'requested',
      agreedPrice,
      currencyCode: data.currencyCode || 'USD',
      commissionPct,
      studentShare,
      platformFee,
      targetCompletionDate: data.targetDate,
      milestones: [],
      deliverables: [],
      revisionRequests: [],
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    projects.unshift(newProject);
    saveToStorage('projects', projects);
    return newProject;
  }

  createQuotation(projectId: string, quoteData: {
    scopeSummary: string;
    deliverables: string[];
    totalPrice: number;
    timelineDays: number;
    revisionLimit: number;
    terms: string;
  }): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const project = projects[index];
    const agreedPrice = quoteData.totalPrice;
    const commissionPct = 20.0;
    const platformFee = Math.round(agreedPrice * (commissionPct / 100));
    const studentShare = agreedPrice - platformFee;

    const updated: Project = {
      ...project,
      status: 'quoted',
      agreedPrice,
      platformFee,
      studentShare,
      quotation: {
        id: `quote-${Date.now()}`,
        projectId,
        ...quoteData,
        isAccepted: false,
        createdAt: new Date().toISOString(),
      },
      updatedAt: new Date().toISOString(),
    };

    projects[index] = updated;
    saveToStorage('projects', projects);
    return updated;
  }

  acceptQuotation(projectId: string): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const project = projects[index];
    if (!project.quotation) throw new Error('No quotation found');

    const updated: Project = {
      ...project,
      status: project.assignedStudentId ? 'in_progress' : 'assigned',
      quotation: {
        ...project.quotation,
        isAccepted: true,
        acceptedAt: new Date().toISOString(),
      },
      updatedAt: new Date().toISOString(),
    };

    projects[index] = updated;
    saveToStorage('projects', projects);
    return updated;
  }

  assignStudentToProject(projectId: string, studentId: string, studentName: string): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const project = projects[index];
    const updated: Project = {
      ...project,
      assignedStudentId: studentId,
      assignedStudentName: studentName,
      status: project.quotation?.isAccepted ? 'in_progress' : 'assigned',
      updatedAt: new Date().toISOString(),
    };

    projects[index] = updated;
    saveToStorage('projects', projects);
    return updated;
  }

  addMilestone(projectId: string, milestone: {
    title: string;
    description: string;
    dueDate: string;
    amount: number;
  }): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const newMs = {
      id: `ms-${Date.now()}`,
      projectId,
      ...milestone,
      status: 'pending' as MilestoneStatus,
    };

    projects[index].milestones.push(newMs);
    projects[index].updatedAt = new Date().toISOString();
    saveToStorage('projects', projects);
    return projects[index];
  }

  submitDeliverable(projectId: string, data: {
    studentId: string;
    milestoneId?: string;
    title: string;
    description: string;
    externalUrl?: string;
    fileUrl?: string;
  }): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const deliverable = {
      id: `deliv-${Date.now()}`,
      projectId,
      ...data,
      isApproved: false,
      submittedAt: new Date().toISOString(),
    };

    projects[index].deliverables.push(deliverable);
    projects[index].status = 'submitted';

    if (data.milestoneId) {
      const ms = projects[index].milestones.find((m) => m.id === data.milestoneId);
      if (ms) ms.status = 'submitted';
    }

    projects[index].updatedAt = new Date().toISOString();
    saveToStorage('projects', projects);
    return projects[index];
  }

  approveDeliverable(projectId: string, deliverableId: string): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const deliv = projects[index].deliverables.find((d) => d.id === deliverableId);
    if (deliv) {
      deliv.isApproved = true;
      deliv.reviewedAt = new Date().toISOString();
    }

    if (deliv?.milestoneId) {
      const ms = projects[index].milestones.find((m) => m.id === deliv.milestoneId);
      if (ms) {
        ms.status = 'approved';
        ms.completedAt = new Date().toISOString();
      }
    }

    projects[index].updatedAt = new Date().toISOString();
    saveToStorage('projects', projects);
    return projects[index];
  }

  requestRevision(projectId: string, deliverableId: string, feedback: string): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const rev = {
      id: `rev-${Date.now()}`,
      projectId,
      deliverableId,
      feedback,
      requestedAt: new Date().toISOString(),
      isResolved: false,
    };

    projects[index].revisionRequests.push(rev);
    projects[index].status = 'revision_requested';
    projects[index].updatedAt = new Date().toISOString();
    saveToStorage('projects', projects);
    return projects[index];
  }

  completeProject(projectId: string): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const project = projects[index];
    project.status = 'completed';
    project.completedAt = new Date().toISOString();
    project.updatedAt = new Date().toISOString();

    // Create sandbox transaction record for the project
    const transactions = this.getTransactions();
    const commissionAmount = Math.round(project.agreedPrice * (project.commissionPct / 100));
    const studentGrossShare = project.agreedPrice - commissionAmount;

    const newTxn: Transaction = {
      id: `txn-${Date.now()}`,
      projectId: project.id,
      projectTitle: project.title,
      businessId: project.businessId,
      businessName: project.businessName,
      studentId: project.assignedStudentId,
      studentName: project.assignedStudentName,
      grossAmount: project.agreedPrice,
      currencyCode: project.currencyCode || 'USD',
      commissionPercentage: project.commissionPct,
      commissionAmount,
      studentGrossShare,
      paymentProvider: 'ONVER Marketplace Sandbox',
      providerReference: `ONV-TXN-${Date.now()}`,
      status: 'paid',
      settlementStatus: 'settled',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    transactions.unshift(newTxn);
    saveToStorage('transactions', transactions);

    // Update student earnings & completed projects count
    if (project.assignedStudentId) {
      const students = this.getStudents();
      const sIdx = students.findIndex((s) => s.id === project.assignedStudentId);
      if (sIdx !== -1) {
        students[sIdx].totalCompletedProjects += 1;
        students[sIdx].totalEarnings += studentGrossShare;
        saveToStorage('students', students);
      }
    }

    saveToStorage('projects', projects);
    return project;
  }

  addProjectMessage(projectId: string, messageData: {
    senderId: string;
    senderName: string;
    senderRole: 'business_owner' | 'student_partner' | 'admin';
    message: string;
  }): Project {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const msg = {
      id: `msg-${Date.now()}`,
      projectId,
      ...messageData,
      sentAt: new Date().toISOString(),
    };

    projects[index].messages.push(msg);
    saveToStorage('projects', projects);
    return projects[index];
  }

  // Transactions & Ledger
  getTransactions(): Transaction[] {
    return loadFromStorage<Transaction[]>('transactions', INITIAL_TRANSACTIONS);
  }

  // Enquiries
  getEnquiries(): CustomerEnquiry[] {
    return loadFromStorage<CustomerEnquiry[]>('enquiries', INITIAL_ENQUIRIES);
  }

  getEnquiriesByBusiness(businessId: string): CustomerEnquiry[] {
    return this.getEnquiries().filter((e) => e.businessId === businessId);
  }

  createEnquiry(enquiry: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>): CustomerEnquiry {
    const enquiries = this.getEnquiries();
    const newEnquiry: CustomerEnquiry = {
      ...enquiry,
      id: `enq-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    enquiries.unshift(newEnquiry);
    saveToStorage('enquiries', enquiries);
    return newEnquiry;
  }

  updateEnquiryStatus(id: string, status: EnquiryStatus): CustomerEnquiry {
    const enquiries = this.getEnquiries();
    const index = enquiries.findIndex((e) => e.id === id);
    if (index === -1) throw new Error('Enquiry not found');
    enquiries[index].status = status;
    saveToStorage('enquiries', enquiries);
    return enquiries[index];
  }

  // Disputes
  getDisputes(): Dispute[] {
    return loadFromStorage<Dispute[]>('disputes', INITIAL_DISPUTES);
  }

  createDispute(data: Omit<Dispute, 'id' | 'createdAt' | 'status'>): Dispute {
    const disputes = this.getDisputes();
    const newDispute: Dispute = {
      ...data,
      id: `disp-${Date.now()}`,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    disputes.unshift(newDispute);
    saveToStorage('disputes', disputes);
    return newDispute;
  }

  resolveDispute(id: string, notes: string): Dispute {
    const disputes = this.getDisputes();
    const index = disputes.findIndex((d) => d.id === id);
    if (index === -1) throw new Error('Dispute not found');
    disputes[index].status = 'resolved';
    disputes[index].adminResolutionNotes = notes;
    disputes[index].resolvedAt = new Date().toISOString();
    saveToStorage('disputes', disputes);
    return disputes[index];
  }

  // Summary Analytics
  getAdminMetrics() {
    const businesses = this.getBusinesses();
    const students = this.getStudents();
    const projects = this.getProjects();
    const transactions = this.getTransactions();

    const totalTransactionVolume = transactions.reduce((acc, t) => acc + t.grossAmount, 0);
    const totalCommissionsEarned = transactions.reduce((acc, t) => acc + t.commissionAmount, 0);

    return {
      totalBusinesses: businesses.length,
      approvedBusinesses: businesses.filter((b) => b.status === 'approved').length,
      pendingBusinesses: businesses.filter((b) => b.status === 'under_review' || b.status === 'submitted').length,
      totalStudents: students.length,
      verifiedStudents: students.filter((s) => s.verificationStatus === 'verified').length,
      pendingStudents: students.filter((s) => s.verificationStatus === 'submitted').length,
      totalProjects: projects.length,
      activeProjects: projects.filter((p) => p.status === 'in_progress' || p.status === 'assigned' || p.status === 'submitted').length,
      completedProjects: projects.filter((p) => p.status === 'completed').length,
      totalTransactionVolume,
      totalCommissionsEarned,
      commissionRatePct: 20.0,
    };
  }

  // Users
  getUsers(): UserProfile[] {
    return loadFromStorage<UserProfile[]>('users', INITIAL_USERS);
  }
}

export const dataStore = new DataStoreService();
