export type Role = 'client' | 'manager' | 'vendor';

export interface User {
  id: string;
  role: Role;
  name: string;
  email: string;
  phone: string;
  companyId?: string; // for manager & vendor (multi-tenancy isolation)
  vendorId?: string;  // e.g. VEN1025 for vendor
  avatarUrl?: string;
}

export interface Company {
  id: string; // Tenant ID: C001, C002, etc.
  name: string;
  slug: string;
  logo: string;
  bannerImage: string;
  tagline: string;
  description: string;
  services: string[];
  contactEmail: string;
  contactPhone: string;
  location: string;
  rating: number;
  completedEventsCount: number;
}

export interface Vendor {
  id: string;
  vendorId: string; // Auto-generated ID (e.g. VEN1025) used for activation
  companyId: string; // Tenant isolation: belonging to specific company
  name: string;
  category: string;
  contactPerson: string;
  email: string;
  phone: string;
  isActivated: boolean;
  status: 'active' | 'inactive';
  createdDate: string;
}

export type EnquiryStatus = 'submitted' | 'under_review' | 'approved' | 'rejected';

export interface Enquiry {
  id: string;
  companyId: string; // Target Company / Tenant
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: number;
  budget: string;
  requiredServices: string[];
  notes: string;
  status: EnquiryStatus;
  managerReviewNotes?: string;
  createdAt: string;
  associatedEventId?: string; // Created when approved
}

export type EventStatus = 'planning' | 'in_progress' | 'completed' | 'cancelled';

export interface OperationalEvent {
  id: string;
  companyId: string; // Tenant ID
  enquiryId: string; // Source of truth from approved enquiry
  clientId: string;
  clientName: string;
  clientContact: string;
  title: string;
  eventType: string;
  date: string;
  venue: string;
  guestCount: number;
  budget: string;
  requiredServices: string[];
  status: EventStatus;
  overallProgress: number; // 0 - 100%
  createdAt: string;
  completedAt?: string;
}

export type AssignmentStatus = 'pending_acceptance' | 'accepted' | 'rejected' | 'in_progress' | 'completed';

export interface VendorAssignment {
  id: string;
  companyId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  vendorSystemId: string; // Vendor.id
  vendorId: string; // VEN1025
  vendorName: string;
  serviceCategory: string;
  instructions: string;
  status: AssignmentStatus;
  rejectionReason?: string;
  progressPercent: number; // 0 - 100
  lastUpdateNote?: string;
  assignedAt: string;
  updatedAt: string;
}

export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';
export type IssueStatus = 'reported' | 'manager_reviewing' | 'resolved';

export interface OperationalIssue {
  id: string;
  companyId: string;
  eventId: string;
  eventTitle: string;
  vendorId: string;
  vendorName: string;
  issueType: string;
  priority: IssuePriority;
  description: string;
  status: IssueStatus;
  resolutionNotes?: string;
  reportedAt: string;
  resolvedAt?: string;
}

export interface RestApiLog {
  id: string;
  timestamp: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  endpoint: string;
  tenantId?: string;
  role: Role;
  statusCode: number;
  summary: string;
}
