export type UserRole = 'customer' | 'freelancer' | 'business_owner' | 'student_partner' | 'admin';

export type BusinessStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'suspended';

export type StudentVerificationStatus = 'unverified' | 'submitted' | 'under_review' | 'verified' | 'rejected';

export type ProjectStatus = 
  | 'requested' 
  | 'under_review' 
  | 'quoted' 
  | 'awaiting_approval' 
  | 'assigned' 
  | 'in_progress' 
  | 'submitted' 
  | 'revision_requested' 
  | 'approved' 
  | 'completed' 
  | 'cancelled' 
  | 'disputed';

export type ApplicationStatus = 'pending' | 'shortlisted' | 'accepted' | 'rejected' | 'withdrawn';

export type MilestoneStatus = 'pending' | 'in_progress' | 'submitted' | 'approved' | 'completed';

export type TransactionStatus = 'pending' | 'initiated' | 'paid' | 'failed' | 'refund_requested' | 'refunded' | 'partially_refunded' | 'disputed';

export type EnquiryStatus = 'new' | 'contacted' | 'resolved' | 'archived';

export type DisputeStatus = 'open' | 'under_review' | 'awaiting_response' | 'resolved' | 'closed';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  businessId?: string;
  studentId?: string;
}

export interface BusinessCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  displayOrder: number;
}

export interface BusinessHours {
  dayOfWeek: number; // 0=Sunday, 1=Monday...
  dayName: string;
  opensAt?: string;
  closesAt?: string;
  isClosed: boolean;
}

export interface BusinessSocialLinks {
  instagram?: string;
  facebook?: string;
  whatsapp?: string;
  website?: string;
}

export interface CatalogueItem {
  id: string;
  businessId: string;
  name: string;
  description: string;
  category: string;
  itemType: 'product' | 'service';
  price?: number;
  currencyCode?: string;
  isPriceOnRequest: boolean;
  imageUrl?: string;
  isAvailable: boolean;
  createdAt: string;
}

export interface Business {
  id: string;
  ownerId: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  subcategory?: string;
  email: string;
  phone: string;
  whatsapp?: string;
  website?: string;
  addressLine: string;
  locality?: string;
  countryCode?: string;
  countryName?: string;
  state: string;
  district: string;
  city: string;
  pincode: string;
  currencyCode?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
  logoUrl?: string;
  coverUrl?: string;
  images: string[];
  hours: BusinessHours[];
  socialLinks: BusinessSocialLinks;
  status: BusinessStatus;
  rejectionReason?: string;
  approvedAt?: string;
  isFeatured: boolean;
  profileCompletionPct: number;
  totalViews: number;
  totalQrScans: number;
  createdAt: string;
  updatedAt: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  collegeInstitution: string;
  course: string;
  academicYear: string;
  countryCode?: string;
  countryName?: string;
  state?: string;
  city?: string;
  languages?: string[];
  servicesOffered?: string[];
  bio: string;
  avatarUrl?: string;
  portfolioImages?: string[];
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  skills: string[];
  experienceSummary: string;
  isAvailable: boolean;
  verificationStatus: StudentVerificationStatus;
  verificationDocUrl?: string;
  verifiedAt?: string;
  rating: number;
  totalCompletedProjects: number;
  totalEarnings: number;
  createdAt: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedScope: string;
  estimatedStartingPrice: number;
  typicalTimeline: string;
  icon: string;
}

export interface ServiceRequest {
  id: string;
  businessId: string;
  businessName: string;
  serviceCategorySlug: string;
  title: string;
  description: string;
  requiredDeliverables: string;
  budget: number;
  deadline: string;
  referenceFiles?: string[];
  status: ProjectStatus;
  createdAt: string;
}

export interface ProjectMilestone {
  id: string;
  projectId: string;
  title: string;
  description: string;
  dueDate: string;
  amount: number;
  status: MilestoneStatus;
  deliverablesSummary?: string;
  completedAt?: string;
}

export interface Deliverable {
  id: string;
  projectId: string;
  milestoneId?: string;
  studentId: string;
  title: string;
  description: string;
  fileUrl?: string;
  externalUrl?: string;
  isApproved: boolean;
  submittedAt: string;
  reviewedAt?: string;
}

export interface RevisionRequest {
  id: string;
  projectId: string;
  deliverableId: string;
  feedback: string;
  requestedAt: string;
  isResolved: boolean;
}

export interface ProjectMessage {
  id: string;
  projectId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  message: string;
  attachmentUrl?: string;
  sentAt: string;
}

export interface Quotation {
  id: string;
  projectId: string;
  scopeSummary: string;
  deliverables: string[];
  totalPrice: number;
  timelineDays: number;
  revisionLimit: number;
  terms: string;
  isAccepted: boolean;
  acceptedAt?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  requestId?: string;
  businessId: string;
  businessName: string;
  serviceCategory: string;
  assignedStudentId?: string;
  assignedStudentName?: string;
  title: string;
  description: string;
  status: ProjectStatus;
  agreedPrice: number;
  currencyCode?: string;
  commissionPct: number; // typically 20.0
  studentShare: number; // 80.0%
  platformFee: number; // 20.0%
  startDate?: string;
  targetCompletionDate?: string;
  completedAt?: string;
  milestones: ProjectMilestone[];
  quotation?: Quotation;
  deliverables: Deliverable[];
  revisionRequests: RevisionRequest[];
  messages: ProjectMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectApplication {
  id: string;
  projectId: string;
  studentId: string;
  studentName: string;
  studentInstitution: string;
  studentRating: number;
  proposal: string;
  estimatedDays: number;
  proposedAmount: number;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface Transaction {
  id: string;
  projectId: string;
  projectTitle: string;
  businessId: string;
  businessName: string;
  studentId?: string;
  studentName?: string;
  grossAmount: number;
  currencyCode?: string;
  commissionPercentage: number; // 20%
  commissionAmount: number;
  studentGrossShare: number;
  paymentProvider: string;
  providerReference: string;
  status: TransactionStatus;
  settlementStatus: 'pending' | 'settled';
  createdAt: string;
  updatedAt: string;
}

export interface CustomerEnquiry {
  id: string;
  businessId: string;
  businessName: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  message: string;
  itemId?: string;
  itemName?: string;
  status: EnquiryStatus;
  source: 'website' | 'qr_scan';
  createdAt: string;
}

export interface QRIdentity {
  id: string;
  businessId: string;
  businessSlug: string;
  targetUrl: string;
  isActive: boolean;
  totalScans: number;
  lastScannedAt?: string;
  createdAt: string;
}

export interface QRScanEvent {
  id: string;
  businessId: string;
  scannedAt: string;
  source: string;
}

export interface Dispute {
  id: string;
  projectId: string;
  projectTitle: string;
  raisedById: string;
  raisedByName: string;
  raisedByRole: UserRole;
  reason: string;
  evidence?: string;
  status: DisputeStatus;
  adminResolutionNotes?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface Review {
  id: string;
  projectId: string;
  businessId: string;
  businessName: string;
  studentId: string;
  studentName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}
