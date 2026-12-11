import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Layers,
  Database,
  Network,
  Workflow,
  ShieldCheck,
  Building2,
  Trash2,
  FileCode2,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export const ArchitectureModal: React.FC = () => {
  const {
    showArchitectureModal,
    setShowArchitectureModal,
    apiLogs,
    clearApiLogs,
    currentTenantId,
    companies,
    vendors,
    enquiries,
    events,
    assignments,
    issues,
    users,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'workflow' | 'tenancy' | 'database' | 'apis'>('workflow');

  if (!showArchitectureModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Multi-Company Event SaaS · System Architecture</span>
                <span className="text-[11px] font-mono bg-indigo-950 border border-indigo-700/60 text-indigo-300 px-2 py-0.5 rounded">
                  Final Year Project
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Interactive verification of multi-tenancy, PostgreSQL relational schema, and FastAPI REST communication.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowArchitectureModal(false)}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 px-5 pt-3 border-b border-slate-800 bg-slate-950/40 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('workflow')}
            className={`px-4 py-2 font-semibold transition-colors flex items-center gap-1.5 border-b-2 ${
              activeTab === 'workflow'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>1. Core Workflow (Section 3 & 14)</span>
          </button>
          <button
            onClick={() => setActiveTab('tenancy')}
            className={`px-4 py-2 font-semibold transition-colors flex items-center gap-1.5 border-b-2 ${
              activeTab === 'tenancy'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>2. Multi-Tenant Isolation (Section 7)</span>
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`px-4 py-2 font-semibold transition-colors flex items-center gap-1.5 border-b-2 ${
              activeTab === 'database'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>3. PostgreSQL Tables (Section 8)</span>
          </button>
          <button
            onClick={() => setActiveTab('apis')}
            className={`px-4 py-2 font-semibold transition-colors flex items-center gap-1.5 border-b-2 ${
              activeTab === 'apis'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>4. FastAPI REST Log ({apiLogs.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs space-y-6">
          {/* TAB 1: WORKFLOW */}
          {activeTab === 'workflow' && (
            <div className="space-y-6">
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-[11px] leading-relaxed text-indigo-300">
                <div className="text-slate-400 mb-2 font-bold uppercase tracking-wider text-xs">
                  Operational Lifecycle Sequence:
                </div>
                <div className="space-y-1">
                  <div>1. Client: Browse Companies → Select Services → Submit Enquiry</div>
                  <div className="text-slate-500">      ↓ (REST: POST /api/v1/enquiries)</div>
                  <div>2. Event Manager: Reviews Enquiry → Under Review → Approve / Reject</div>
                  <div className="text-emerald-400">      ↓ On Approval: Operational Event auto-created (No duplicate data entry!)</div>
                  <div>3. Event Manager: Opens Event Operations → Selects Service → Assigns Registered Vendor</div>
                  <div className="text-slate-500">      ↓ (REST: POST /api/v1/assignments, Status: Pending Acceptance)</div>
                  <div>4. Vendor: Logs in via Vendor ID → Accepts or Declines Assignment</div>
                  <div className="text-amber-400">      ├─ If Declined → Event Manager replaces vendor</div>
                  <div className="text-indigo-400">      └─ If Accepted → Work Status moves to In Progress</div>
                  <div>5. Vendor reports operational bottlenecks (Issues) independently of work progress:</div>
                  <div className="text-slate-500">      ↓ (REST: POST /api/v1/issues → Manager Reviewing → Resolved)</div>
                  <div>6. Vendor logs milestone progress (25% → 50% → 100% Completed)</div>
                  <div className="text-emerald-400">      ↓ Automatic progress aggregation: Event progress auto-updates in real-time!</div>
                  <div>7. All Vendor Work Completed → Event Completed</div>
                  <div>8. Client monitors high-level milestone completion without exposed internal costs!</div>
                </div>
              </div>

              {/* Roles matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/70 space-y-2">
                  <div className="font-bold text-white text-sm text-indigo-400">Client Role</div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300">
                    <li>Browse verified event companies</li>
                    <li>Submit detailed event enquiries</li>
                    <li>Track enquiry review status</li>
                    <li>Monitor overall event progress bar</li>
                    <li>Personal profile management</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/70 space-y-2">
                  <div className="font-bold text-white text-sm text-emerald-400">Event Manager Role</div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300">
                    <li>Company profile & services catalog</li>
                    <li>Add vendors with auto-generated ID</li>
                    <li>Review, approve or reject enquiries</li>
                    <li>Convert approved enquiry into event</li>
                    <li>Assign & replace event vendors</li>
                    <li>Resolve reported operational issues</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/70 space-y-2">
                  <div className="font-bold text-white text-sm text-amber-400">Vendor Role</div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300">
                    <li>Account activation via Vendor ID</li>
                    <li>Accept or reject work orders</li>
                    <li>Update milestone work status</li>
                    <li>Report operational issues to manager</li>
                    <li>Track manager resolution feedback</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MULTI-TENANCY */}
          {activeTab === 'tenancy' && (
            <div className="space-y-6">
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Backend-Level Multi-Tenant Data Isolation</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  As specified in Section 7 of the abstract, every company-related record (Vendors, Enquiries, Events, Assignments, and Issues) is strictly partitioned by its <strong>Company/Tenant ID</strong> (e.g. <code>C001</code> for Dream Events, <code>C002</code> for Royal Events, <code>C003</code> for Star Events).
                </p>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-300">
                  <div className="text-emerald-400 font-bold">SQL WHERE Clause Backend Policy:</div>
                  <code>SELECT * FROM enquiries WHERE company_id = current_user.company_id;</code>
                </div>
              </div>

              {/* Live Tenant State Breakdown */}
              <div className="space-y-3">
                <h3 className="font-bold text-white text-xs uppercase tracking-wider text-slate-400">
                  Live Database Partition Statistics by Tenant
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {companies.map(c => {
                    const cVendors = vendors.filter(v => v.companyId === c.id);
                    const cEnquiries = enquiries.filter(e => e.companyId === c.id);
                    const cEvents = events.filter(e => e.companyId === c.id);
                    const cIssues = issues.filter(i => i.companyId === c.id);

                    const isCurrent = currentTenantId === c.id;

                    return (
                      <div
                        key={c.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isCurrent
                            ? 'bg-slate-800/90 border-emerald-500 shadow-md ring-1 ring-emerald-500/50'
                            : 'bg-slate-800/40 border-slate-700/60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-emerald-400 text-xs">
                            {c.id}
                          </span>
                          {isCurrent && (
                            <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-1.5 py-0.2 rounded font-bold">
                              Active Context
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-white text-sm mt-1">{c.name}</h4>
                        <div className="space-y-1.5 text-slate-400 text-xs mt-3 pt-3 border-t border-slate-700/60 font-mono">
                          <div className="flex justify-between">
                            <span>Vendors:</span>
                            <span className="text-white font-bold">{cVendors.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Enquiries:</span>
                            <span className="text-white font-bold">{cEnquiries.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Events:</span>
                            <span className="text-white font-bold">{cEvents.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Issues:</span>
                            <span className="text-white font-bold">{cIssues.length}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DATABASE SCHEMA */}
          {activeTab === 'database' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">PostgreSQL Relational Schema</h3>
                  <p className="text-xs text-slate-400">
                    Tables, foreign keys, and active live record counts (Section 8).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Users Table */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-indigo-400 font-bold">
                    <span>TABLE: users</span>
                    <span className="text-slate-400 font-normal">{users.length} rows</span>
                  </div>
                  <div className="text-slate-400 space-y-0.5">
                    <div>id: VARCHAR(36) PRIMARY KEY</div>
                    <div>role: VARCHAR(20) [client, manager, vendor]</div>
                    <div>name: VARCHAR(120)</div>
                    <div>email: VARCHAR(120) UNIQUE</div>
                    <div>company_id: VARCHAR(36) NULL [FK -&gt; companies.id]</div>
                    <div>vendor_id: VARCHAR(20) NULL [FK -&gt; vendors.vendor_id]</div>
                  </div>
                </div>

                {/* Companies Table */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-indigo-400 font-bold">
                    <span>TABLE: companies</span>
                    <span className="text-slate-400 font-normal">{companies.length} rows</span>
                  </div>
                  <div className="text-slate-400 space-y-0.5">
                    <div>id: VARCHAR(36) PRIMARY KEY [C001, C002, C003]</div>
                    <div>name: VARCHAR(150)</div>
                    <div>services: JSONB / TEXT[]</div>
                    <div>location: VARCHAR(200)</div>
                    <div>contact_email: VARCHAR(120)</div>
                    <div>contact_phone: VARCHAR(30)</div>
                  </div>
                </div>

                {/* Vendors Table */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-indigo-400 font-bold">
                    <span>TABLE: vendors</span>
                    <span className="text-slate-400 font-normal">{vendors.length} rows</span>
                  </div>
                  <div className="text-slate-400 space-y-0.5">
                    <div>id: VARCHAR(36) PRIMARY KEY</div>
                    <div>vendor_id: VARCHAR(20) UNIQUE [e.g. VEN1025]</div>
                    <div>company_id: VARCHAR(36) [Tenant Key]</div>
                    <div>category: VARCHAR(80)</div>
                    <div>is_activated: BOOLEAN DEFAULT FALSE</div>
                    <div>status: VARCHAR(20) DEFAULT 'active'</div>
                  </div>
                </div>

                {/* Enquiries Table */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-indigo-400 font-bold">
                    <span>TABLE: enquiries</span>
                    <span className="text-slate-400 font-normal">{enquiries.length} rows</span>
                  </div>
                  <div className="text-slate-400 space-y-0.5">
                    <div>id: VARCHAR(36) PRIMARY KEY</div>
                    <div>company_id: VARCHAR(36) [Tenant Key]</div>
                    <div>client_id: VARCHAR(36) [FK -&gt; users.id]</div>
                    <div>event_type: VARCHAR(100)</div>
                    <div>status: VARCHAR(20) [submitted, under_review, approved, rejected]</div>
                    <div>associated_event_id: VARCHAR(36) NULL</div>
                  </div>
                </div>

                {/* Events Table */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-indigo-400 font-bold">
                    <span>TABLE: events</span>
                    <span className="text-slate-400 font-normal">{events.length} rows</span>
                  </div>
                  <div className="text-slate-400 space-y-0.5">
                    <div>id: VARCHAR(36) PRIMARY KEY</div>
                    <div>company_id: VARCHAR(36) [Tenant Key]</div>
                    <div>enquiry_id: VARCHAR(36) [Source of Truth FK]</div>
                    <div>title: VARCHAR(200)</div>
                    <div>overall_progress: INTEGER DEFAULT 0</div>
                    <div>status: VARCHAR(20) [planning, in_progress, completed]</div>
                  </div>
                </div>

                {/* Vendor Assignments Table */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-indigo-400 font-bold">
                    <span>TABLE: vendor_assignments</span>
                    <span className="text-slate-400 font-normal">{assignments.length} rows</span>
                  </div>
                  <div className="text-slate-400 space-y-0.5">
                    <div>id: VARCHAR(36) PRIMARY KEY</div>
                    <div>event_id: VARCHAR(36) [FK -&gt; events.id]</div>
                    <div>vendor_id: VARCHAR(20) [FK -&gt; vendors.vendor_id]</div>
                    <div>service_category: VARCHAR(80)</div>
                    <div>status: [pending_acceptance, accepted, rejected, in_progress, completed]</div>
                    <div>progress_percent: INTEGER (0 - 100)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FASTAPI REST APIS */}
          {activeTab === 'apis' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">FastAPI Client-Server Communication Log</h3>
                  <p className="text-xs text-slate-400">
                    Real-time REST endpoint invocations with tenant header parameter validation (Section 10).
                  </p>
                </div>
                <button
                  onClick={clearApiLogs}
                  className="px-2.5 py-1 text-slate-400 hover:text-rose-400 bg-slate-800 rounded flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear Logs</span>
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-800 divide-y divide-slate-800/80 font-mono text-[11px]">
                {apiLogs.map(log => (
                  <div key={log.id} className="p-3 flex items-start justify-between gap-3 hover:bg-slate-900/50">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-bold px-1.5 py-0.2 rounded text-[10px] ${
                            log.method === 'POST'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : log.method === 'PATCH' || log.method === 'PUT'
                              ? 'bg-amber-950 text-amber-400 border border-amber-800'
                              : 'bg-blue-950 text-blue-400 border border-blue-800'
                          }`}
                        >
                          {log.method}
                        </span>
                        <span className="text-white font-semibold">{log.endpoint}</span>
                        <span className="text-slate-500">[{log.statusCode}]</span>
                      </div>
                      <div className="text-slate-400 text-[11px]">{log.summary}</div>
                    </div>
                    <div className="text-slate-500 shrink-0 text-[10px]">
                      {log.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
