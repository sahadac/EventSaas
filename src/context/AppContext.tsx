import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Role,
  User,
  Company,
  Vendor,
  Enquiry,
  EnquiryStatus,
  OperationalEvent,
  EventStatus,
  VendorAssignment,
  AssignmentStatus,
  OperationalIssue,
  IssueStatus,
  IssuePriority,
  RestApiLog,
} from '../types';
import {
  INITIAL_COMPANIES,
  INITIAL_USERS,
  INITIAL_VENDORS,
  INITIAL_ENQUIRIES,
  INITIAL_EVENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_ISSUES,
} from '../data/mockData';

interface AppContextType {
  currentUser: User;
  currentRole: Role;
  currentTenantId: string;
  currentCompany: Company;
  companies: Company[];
  users: User[];
  vendors: Vendor[];
  enquiries: Enquiry[];
  events: OperationalEvent[];
  assignments: VendorAssignment[];
  issues: OperationalIssue[];
  apiLogs: RestApiLog[];
  activeView: string;
  showArchitectureModal: boolean;
  
  // Navigation & Switching
  setActiveView: (view: string) => void;
  setShowArchitectureModal: (show: boolean) => void;
  switchRole: (role: Role, companyId?: string, vendorId?: string) => void;
  switchTenant: (companyId: string) => void;
  
  // Tenant-scoped queries (enforcing Section 7 & 9 isolation)
  tenantVendors: Vendor[];
  tenantEnquiries: Enquiry[];
  tenantEvents: OperationalEvent[];
  tenantAssignments: VendorAssignment[];
  tenantIssues: OperationalIssue[];
  
  // Client-scoped queries
  clientEnquiries: Enquiry[];
  clientEvents: OperationalEvent[];
  
  // Vendor-scoped queries
  vendorAssignments: VendorAssignment[];
  vendorIssues: OperationalIssue[];

  // Functional Actions
  submitEnquiry: (data: {
    companyId: string;
    eventType: string;
    eventDate: string;
    location: string;
    guestCount: number;
    budget: string;
    requiredServices: string[];
    notes: string;
  }) => void;
  updateEnquiryStatus: (enquiryId: string, status: EnquiryStatus, managerNotes?: string) => void;
  createEventDirectly: (data: Omit<OperationalEvent, 'id' | 'createdAt' | 'overallProgress'>) => void;
  updateEventStatus: (eventId: string, status: EventStatus) => void;
  assignVendorToEvent: (data: {
    eventId: string;
    vendorId: string; // VEN1025
    serviceCategory: string;
    instructions: string;
  }) => void;
  respondToAssignment: (assignmentId: string, response: 'accept' | 'reject', reason?: string) => void;
  replaceVendorAssignment: (assignmentId: string, newVendorId: string, instructions: string) => void;
  updateWorkProgress: (assignmentId: string, status: AssignmentStatus, progressPercent: number, note?: string) => void;
  reportIssue: (data: {
    eventId: string;
    issueType: string;
    priority: IssuePriority;
    description: string;
  }) => void;
  updateIssueStatus: (issueId: string, status: IssueStatus, resolutionNotes?: string) => void;
  addVendor: (data: {
    name: string;
    category: string;
    contactPerson: string;
    email: string;
    phone: string;
  }) => string; // returns generated Vendor ID
  activateVendorAccount: (vendorId: string, contactPerson: string, phone: string) => { success: boolean; message: string };
  updateCompanyProfile: (companyId: string, updates: Partial<Company>) => void;
  updateUserProfile: (updates: Partial<User>) => void;
  resetToDefaultData: () => void;
  clearApiLogs: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_PREFIX = 'eventsaas_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state with LocalStorage persistence
  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'companies');
    return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [vendors, setVendors] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'vendors');
    return saved ? JSON.parse(saved) : INITIAL_VENDORS;
  });

  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'enquiries');
    return saved ? JSON.parse(saved) : INITIAL_ENQUIRIES;
  });

  const [events, setEvents] = useState<OperationalEvent[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [assignments, setAssignments] = useState<VendorAssignment[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'assignments');
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [issues, setIssues] = useState<OperationalIssue[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'issues');
    return saved ? JSON.parse(saved) : INITIAL_ISSUES;
  });

  // Current session state
  const [currentUser, setCurrentUser] = useState<User>(() => users[1]); // Default to Manager (Priya - Dream Events) for instant operational view
  const [currentTenantId, setCurrentTenantId] = useState<string>('C001');
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [showArchitectureModal, setShowArchitectureModal] = useState<boolean>(false);

  // Simulated REST API log for demonstrating FastAPI backend interaction
  const [apiLogs, setApiLogs] = useState<RestApiLog[]>([
    {
      id: 'log-0',
      timestamp: new Date().toLocaleTimeString(),
      method: 'GET',
      endpoint: '/api/v1/manager/dashboard?company_id=C001',
      tenantId: 'C001',
      role: 'manager',
      statusCode: 200,
      summary: 'Fetched tenant isolated dashboard metrics for Dream Events (C001)',
    },
  ]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'vendors', JSON.stringify(vendors));
  }, [vendors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'issues', JSON.stringify(issues));
  }, [issues]);

  const logApi = (method: RestApiLog['method'], endpoint: string, statusCode: number, summary: string, tenantId?: string) => {
    const newLog: RestApiLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toLocaleTimeString(),
      method,
      endpoint,
      tenantId: tenantId || currentTenantId,
      role: currentUser.role,
      statusCode,
      summary,
    };
    setApiLogs(prev => [newLog, ...prev.slice(0, 49)]);
  };

  const currentCompany = companies.find(c => c.id === currentTenantId) || companies[0];

  // Role switching
  const switchRole = (role: Role, companyId?: string, vendorId?: string) => {
    if (role === 'client') {
      const clientUser = users.find(u => u.role === 'client') || users[0];
      setCurrentUser(clientUser);
      setActiveView('dashboard');
      logApi('POST', '/api/v1/auth/switch-session', 200, `Switched session to Client role (${clientUser.name})`);
    } else if (role === 'manager') {
      const targetTenant = companyId || currentTenantId || 'C001';
      const managerUser = users.find(u => u.role === 'manager' && u.companyId === targetTenant) || users.find(u => u.role === 'manager')!;
      setCurrentUser(managerUser);
      setCurrentTenantId(targetTenant);
      setActiveView('dashboard');
      logApi('POST', `/api/v1/auth/switch-session?company_id=${targetTenant}`, 200, `Switched session to Event Manager role for tenant ${targetTenant}`, targetTenant);
    } else if (role === 'vendor') {
      const targetVendorId = vendorId || 'VEN1025';
      const vendorUser = users.find(u => u.role === 'vendor' && u.vendorId === targetVendorId) || users.find(u => u.role === 'vendor')!;
      setCurrentUser(vendorUser);
      if (vendorUser.companyId) {
        setCurrentTenantId(vendorUser.companyId);
      }
      setActiveView('dashboard');
      logApi('POST', `/api/v1/auth/switch-session?vendor_id=${targetVendorId}`, 200, `Switched session to Vendor role (${vendorUser.name})`, vendorUser.companyId);
    }
  };

  // Tenant switching (for Event Manager testing isolation C001 vs C002 vs C003)
  const switchTenant = (companyId: string) => {
    setCurrentTenantId(companyId);
    const tenantManager = users.find(u => u.role === 'manager' && u.companyId === companyId);
    if (tenantManager && currentUser.role === 'manager') {
      setCurrentUser(tenantManager);
    }
    logApi('GET', `/api/v1/tenants/${companyId}/context`, 200, `Active tenant switched to ${companyId}`, companyId);
  };

  // Multi-Tenant Isolation Filtering:
  // Managers only see data for currentTenantId
  const tenantVendors = vendors.filter(v => v.companyId === currentTenantId);
  const tenantEnquiries = enquiries.filter(e => e.companyId === currentTenantId);
  const tenantEvents = events.filter(e => e.companyId === currentTenantId);
  const tenantAssignments = assignments.filter(a => a.companyId === currentTenantId);
  const tenantIssues = issues.filter(i => i.companyId === currentTenantId);

  // Client queries: sees own enquiries and events across companies
  const clientEnquiries = enquiries.filter(e => e.clientId === currentUser.id);
  const clientEvents = events.filter(e => e.clientId === currentUser.id);

  // Vendor queries: sees assignments and issues assigned to their vendorId
  const activeVendorId = currentUser.vendorId || 'VEN1025';
  const vendorAssignments = assignments.filter(a => a.vendorId === activeVendorId);
  const vendorIssues = issues.filter(i => i.vendorId === activeVendorId);

  // Submit Enquiry (Client)
  const submitEnquiry = (data: {
    companyId: string;
    eventType: string;
    eventDate: string;
    location: string;
    guestCount: number;
    budget: string;
    requiredServices: string[];
    notes: string;
  }) => {
    const newId = `ENQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEnquiry: Enquiry = {
      id: newId,
      companyId: data.companyId,
      clientId: currentUser.id,
      clientName: currentUser.name,
      clientEmail: currentUser.email,
      clientPhone: currentUser.phone,
      eventType: data.eventType,
      eventDate: data.eventDate,
      location: data.location,
      guestCount: data.guestCount,
      budget: data.budget,
      requiredServices: data.requiredServices,
      notes: data.notes,
      status: 'submitted',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setEnquiries(prev => [newEnquiry, ...prev]);
    logApi('POST', `/api/v1/enquiries?tenant_id=${data.companyId}`, 201, `New client enquiry ${newId} submitted for tenant ${data.companyId}`, data.companyId);
  };

  // Update Enquiry Status & Auto-Create Event on Approval
  const updateEnquiryStatus = (enquiryId: string, status: EnquiryStatus, managerNotes?: string) => {
    let createdEventId: string | undefined = undefined;

    setEnquiries(prev =>
      prev.map(enq => {
        if (enq.id !== enquiryId) return enq;

        // When approved, auto create operational event!
        if (status === 'approved' && !enq.associatedEventId) {
          createdEventId = `EVT-${Math.floor(500 + Math.random() * 500)}`;
          const newEvent: OperationalEvent = {
            id: createdEventId,
            companyId: enq.companyId,
            enquiryId: enq.id,
            clientId: enq.clientId,
            clientName: enq.clientName,
            clientContact: enq.clientPhone,
            title: `${enq.clientName} - ${enq.eventType}`,
            eventType: enq.eventType,
            date: enq.eventDate,
            venue: enq.location,
            guestCount: enq.guestCount,
            budget: enq.budget,
            requiredServices: enq.requiredServices,
            status: 'planning',
            overallProgress: 0,
            createdAt: new Date().toISOString().split('T')[0],
          };
          setEvents(evs => [newEvent, ...evs]);
          logApi('POST', `/api/v1/events/convert-from-enquiry/${enquiryId}`, 201, `Auto-created operational event ${createdEventId} from approved enquiry`, enq.companyId);
        }

        return {
          ...enq,
          status,
          managerReviewNotes: managerNotes || enq.managerReviewNotes,
          associatedEventId: createdEventId || enq.associatedEventId,
        };
      })
    );

    logApi('PATCH', `/api/v1/enquiries/${enquiryId}/status`, 200, `Enquiry ${enquiryId} status updated to ${status}`);
  };

  // Direct Event Creation (Manager)
  const createEventDirectly = (data: Omit<OperationalEvent, 'id' | 'createdAt' | 'overallProgress'>) => {
    const newId = `EVT-${Math.floor(500 + Math.random() * 500)}`;
    const newEvent: OperationalEvent = {
      ...data,
      id: newId,
      overallProgress: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setEvents(prev => [newEvent, ...prev]);
    logApi('POST', `/api/v1/events?tenant_id=${data.companyId}`, 201, `Direct event ${newId} created for ${data.title}`, data.companyId);
  };

  const updateEventStatus = (eventId: string, status: EventStatus) => {
    setEvents(prev =>
      prev.map(e => (e.id === eventId ? { ...e, status, completedAt: status === 'completed' ? new Date().toISOString().split('T')[0] : e.completedAt } : e))
    );
    logApi('PATCH', `/api/v1/events/${eventId}/status`, 200, `Event ${eventId} status updated to ${status}`);
  };

  // Assign Vendor to Event (Manager)
  const assignVendorToEvent = (data: {
    eventId: string;
    vendorId: string;
    serviceCategory: string;
    instructions: string;
  }) => {
    const targetEvent = events.find(e => e.id === data.eventId);
    const targetVendor = vendors.find(v => v.vendorId === data.vendorId);
    if (!targetEvent || !targetVendor) return;

    const newId = `ASN-${Math.floor(800 + Math.random() * 200)}`;
    const newAssignment: VendorAssignment = {
      id: newId,
      companyId: targetEvent.companyId,
      eventId: targetEvent.id,
      eventTitle: targetEvent.title,
      eventDate: targetEvent.date,
      eventVenue: targetEvent.venue,
      vendorSystemId: targetVendor.id,
      vendorId: targetVendor.vendorId,
      vendorName: targetVendor.name,
      serviceCategory: data.serviceCategory,
      instructions: data.instructions,
      status: 'pending_acceptance',
      progressPercent: 0,
      assignedAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setAssignments(prev => [newAssignment, ...prev]);
    logApi('POST', `/api/v1/assignments`, 201, `Assigned vendor ${targetVendor.name} (${targetVendor.vendorId}) to event ${targetEvent.id}`, targetEvent.companyId);
  };

  // Vendor accepts or rejects assignment
  const respondToAssignment = (assignmentId: string, response: 'accept' | 'reject', reason?: string) => {
    setAssignments(prev =>
      prev.map(a => {
        if (a.id !== assignmentId) return a;
        const newStatus: AssignmentStatus = response === 'accept' ? 'accepted' : 'rejected';
        return {
          ...a,
          status: newStatus,
          rejectionReason: response === 'reject' ? reason || 'Vendor unavailable on specified date' : undefined,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );
    logApi('PATCH', `/api/v1/assignments/${assignmentId}/respond`, 200, `Vendor responded to assignment ${assignmentId}: ${response}`);
  };

  // Replace rejected vendor (Manager)
  const replaceVendorAssignment = (assignmentId: string, newVendorId: string, instructions: string) => {
    const newVendor = vendors.find(v => v.vendorId === newVendorId);
    if (!newVendor) return;

    setAssignments(prev =>
      prev.map(a => {
        if (a.id !== assignmentId) return a;
        return {
          ...a,
          vendorSystemId: newVendor.id,
          vendorId: newVendor.vendorId,
          vendorName: newVendor.name,
          instructions,
          status: 'pending_acceptance',
          progressPercent: 0,
          rejectionReason: undefined,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );
    logApi('PUT', `/api/v1/assignments/${assignmentId}/replace-vendor`, 200, `Replaced vendor for assignment ${assignmentId} with ${newVendor.name}`);
  };

  // Update Work Progress (Vendor)
  const updateWorkProgress = (assignmentId: string, status: AssignmentStatus, progressPercent: number, note?: string) => {
    let affectedEventId = '';

    setAssignments(prev => {
      const updated = prev.map(a => {
        if (a.id !== assignmentId) return a;
        affectedEventId = a.eventId;
        return {
          ...a,
          status,
          progressPercent,
          lastUpdateNote: note || a.lastUpdateNote,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      });

      // Recalculate event overall progress
      if (affectedEventId) {
        setTimeout(() => {
          setEvents(evs =>
            evs.map(ev => {
              if (ev.id !== affectedEventId) return ev;
              const eventAssignments = updated.filter(as => as.eventId === affectedEventId);
              if (eventAssignments.length === 0) return ev;

              const totalProg = eventAssignments.reduce((acc, curr) => acc + curr.progressPercent, 0);
              const avgProg = Math.round(totalProg / eventAssignments.length);

              const allCompleted = eventAssignments.every(as => as.status === 'completed');
              const newEventStatus: EventStatus = allCompleted ? 'completed' : avgProg > 0 ? 'in_progress' : ev.status;

              return {
                ...ev,
                overallProgress: avgProg,
                status: newEventStatus,
              };
            })
          );
        }, 50);
      }

      return updated;
    });

    logApi('PATCH', `/api/v1/assignments/${assignmentId}/progress`, 200, `Vendor updated work status: ${status} (${progressPercent}%)`);
  };

  // Report Issue (Vendor)
  const reportIssue = (data: {
    eventId: string;
    issueType: string;
    priority: IssuePriority;
    description: string;
  }) => {
    const targetEvent = events.find(e => e.id === data.eventId);
    const newId = `ISS-${Math.floor(300 + Math.random() * 200)}`;
    const newIssue: OperationalIssue = {
      id: newId,
      companyId: targetEvent?.companyId || currentTenantId,
      eventId: data.eventId,
      eventTitle: targetEvent?.title || 'Operational Event',
      vendorId: activeVendorId,
      vendorName: currentUser.name,
      issueType: data.issueType,
      priority: data.priority,
      description: data.description,
      status: 'reported',
      reportedAt: new Date().toLocaleString(),
    };

    setIssues(prev => [newIssue, ...prev]);
    logApi('POST', `/api/v1/issues`, 201, `Operational issue ${newId} (${data.priority}) reported by vendor ${activeVendorId}`, targetEvent?.companyId);
  };

  // Update Issue Status (Manager Review & Resolution)
  const updateIssueStatus = (issueId: string, status: IssueStatus, resolutionNotes?: string) => {
    setIssues(prev =>
      prev.map(i => {
        if (i.id !== issueId) return i;
        return {
          ...i,
          status,
          resolutionNotes: resolutionNotes || i.resolutionNotes,
          resolvedAt: status === 'resolved' ? new Date().toLocaleString() : i.resolvedAt,
        };
      })
    );
    logApi('PATCH', `/api/v1/issues/${issueId}/status`, 200, `Manager updated issue ${issueId} condition to ${status}`);
  };

  // Add Vendor (Manager)
  const addVendor = (data: {
    name: string;
    category: string;
    contactPerson: string;
    email: string;
    phone: string;
  }) => {
    const prefix = currentTenantId === 'C001' ? 'VEN10' : currentTenantId === 'C002' ? 'VEN20' : 'VEN30';
    const num = Math.floor(30 + Math.random() * 69);
    const generatedVendorId = `${prefix}${num}`;
    const newSystemId = `V-${Date.now()}`;

    const newVendor: Vendor = {
      id: newSystemId,
      vendorId: generatedVendorId,
      companyId: currentTenantId,
      name: data.name,
      category: data.category,
      contactPerson: data.contactPerson,
      email: data.email,
      phone: data.phone,
      isActivated: false,
      status: 'active',
      createdDate: new Date().toISOString().split('T')[0],
    };

    setVendors(prev => [newVendor, ...prev]);
    logApi('POST', `/api/v1/vendors?tenant_id=${currentTenantId}`, 201, `Added vendor ${data.name}. Generated Vendor ID: ${generatedVendorId}`, currentTenantId);
    return generatedVendorId;
  };

  // Vendor Account Activation Portal
  const activateVendorAccount = (vendorId: string, contactPerson: string, phone: string) => {
    const trimmedId = vendorId.trim().toUpperCase();
    const vendorIndex = vendors.findIndex(v => v.vendorId.toUpperCase() === trimmedId);

    if (vendorIndex === -1) {
      return { success: false, message: `Vendor ID "${trimmedId}" not found in system records. Please verify with your Event Manager.` };
    }

    const matchedVendor = vendors[vendorIndex];
    if (matchedVendor.isActivated) {
      return { success: false, message: `Vendor ID "${trimmedId}" is already activated. Please login directly.` };
    }

    // Activate vendor
    setVendors(prev =>
      prev.map(v => (v.vendorId.toUpperCase() === trimmedId ? { ...v, isActivated: true, contactPerson: contactPerson || v.contactPerson, phone: phone || v.phone } : v))
    );

    // Create user account for vendor if not exists
    const existingUser = users.find(u => u.vendorId === matchedVendor.vendorId);
    if (!existingUser) {
      const newVendorUser: User = {
        id: `USR-VN-${Math.floor(10 + Math.random() * 89)}`,
        role: 'vendor',
        name: contactPerson ? `${contactPerson} (${matchedVendor.name})` : matchedVendor.name,
        email: matchedVendor.email,
        phone: phone || matchedVendor.phone,
        companyId: matchedVendor.companyId,
        vendorId: matchedVendor.vendorId,
      };
      setUsers(u => [...u, newVendorUser]);
    }

    logApi('POST', `/api/v1/vendors/activate`, 200, `Vendor account ${trimmedId} successfully activated`, matchedVendor.companyId);
    return { success: true, message: `Account successfully activated for ${matchedVendor.name}! You can now manage assignments.` };
  };

  // Update Company Profile (Manager)
  const updateCompanyProfile = (companyId: string, updates: Partial<Company>) => {
    setCompanies(prev => prev.map(c => (c.id === companyId ? { ...c, ...updates } : c)));
    logApi('PUT', `/api/v1/companies/${companyId}`, 200, `Updated company profile for ${companyId}`, companyId);
  };

  // Update User Profile
  const updateUserProfile = (updates: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...updates }));
    setUsers(prev => prev.map(u => (u.id === currentUser.id ? { ...u, ...updates } : u)));
    logApi('PUT', `/api/v1/users/${currentUser.id}`, 200, `User profile updated for ${currentUser.name}`);
  };

  // Reset demo data
  const resetToDefaultData = () => {
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'companies');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'users');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'vendors');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'enquiries');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'events');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'assignments');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'issues');

    setCompanies(INITIAL_COMPANIES);
    setUsers(INITIAL_USERS);
    setVendors(INITIAL_VENDORS);
    setEnquiries(INITIAL_ENQUIRIES);
    setEvents(INITIAL_EVENTS);
    setAssignments(INITIAL_ASSIGNMENTS);
    setIssues(INITIAL_ISSUES);
    setCurrentUser(INITIAL_USERS[1]);
    setCurrentTenantId('C001');
    setActiveView('dashboard');
    logApi('POST', '/api/v1/system/reset-demo-db', 200, 'Database reset to default seed state');
  };

  const clearApiLogs = () => {
    setApiLogs([]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole: currentUser.role,
        currentTenantId,
        currentCompany,
        companies,
        users,
        vendors,
        enquiries,
        events,
        assignments,
        issues,
        apiLogs,
        activeView,
        showArchitectureModal,
        setActiveView,
        setShowArchitectureModal,
        switchRole,
        switchTenant,
        tenantVendors,
        tenantEnquiries,
        tenantEvents,
        tenantAssignments,
        tenantIssues,
        clientEnquiries,
        clientEvents,
        vendorAssignments,
        vendorIssues,
        submitEnquiry,
        updateEnquiryStatus,
        createEventDirectly,
        updateEventStatus,
        assignVendorToEvent,
        respondToAssignment,
        replaceVendorAssignment,
        updateWorkProgress,
        reportIssue,
        updateIssueStatus,
        addVendor,
        activateVendorAccount,
        updateCompanyProfile,
        updateUserProfile,
        resetToDefaultData,
        clearApiLogs,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
