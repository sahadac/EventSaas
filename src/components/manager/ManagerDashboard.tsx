import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  CalendarCheck,
  Users,
  AlertTriangle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Layers,
  ChevronRight,
  Plus
} from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const {
    currentUser,
    currentCompany,
    tenantEnquiries,
    tenantEvents,
    tenantVendors,
    tenantIssues,
    setActiveView,
    switchTenant,
    companies,
  } = useApp();

  const newEnquiries = tenantEnquiries.filter(e => e.status === 'submitted' || e.status === 'under_review');
  const activeEvents = tenantEvents.filter(e => e.status === 'in_progress' || e.status === 'planning');
  const openIssues = tenantIssues.filter(i => i.status !== 'resolved');

  return (
    <div className="space-y-6">
      {/* Multi-Tenant Operational Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-xs border border-slate-800">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold bg-emerald-950/80 border border-emerald-800/80 px-2.5 py-0.5 rounded">
                Tenant: {currentCompany.id} · {currentCompany.name}
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">
                | Logged in as: {currentUser.name} (Manager)
              </span>
            </div>

            {/* Quick Tenant Switch for Examiner Evaluation */}
            <div className="flex items-center gap-1.5 bg-slate-800/90 p-1 rounded-lg border border-slate-700 text-xs">
              <span className="text-slate-400 px-2">Switch Tenant:</span>
              {companies.map(c => (
                <button
                  key={c.id}
                  onClick={() => switchTenant(c.id)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    currentCompany.id === c.id
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {c.id}
                </button>
              ))}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {currentCompany.name} Operational Hub
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
            Multi-Tenant SaaS coordination engine. Review incoming client briefs, convert approved enquiries directly into active events, allocate verified service vendors, and resolve field bottlenecks.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => setActiveView('enquiries')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Review New Enquiries ({newEnquiries.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveView('events')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              Manage Events Operations
            </button>
            <button
              onClick={() => setActiveView('vendors')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              Vendor Directory
            </button>
          </div>
        </div>
      </div>

      {/* KPI Overview Grid (Abstract Section 5: Event Manager Dashboard) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div
          onClick={() => setActiveView('enquiries')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              New Enquiries
            </span>
            <MessageSquare className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {newEnquiries.length}
          </div>
          <div className="text-[11px] text-emerald-600 mt-1">Pending review</div>
        </div>

        <div
          onClick={() => setActiveView('events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Active Events
            </span>
            <CalendarCheck className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {activeEvents.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">In operational execution</div>
        </div>

        <div
          onClick={() => setActiveView('events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Events
            </span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {tenantEvents.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Overall projects</div>
        </div>

        <div
          onClick={() => setActiveView('vendors')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Vendors
            </span>
            <Users className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {tenantVendors.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">{currentCompany.id} roster</div>
        </div>

        <div
          onClick={() => setActiveView('issues')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-rose-300 transition-colors cursor-pointer shadow-xs col-span-2 lg:col-span-1"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Open Issues
            </span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-bold text-rose-700 mt-2 font-mono tabular-nums">
            {openIssues.length}
          </div>
          <div className="text-[11px] text-rose-600 mt-1">Requires manager review</div>
        </div>
      </div>

      {/* Two Column Layout: Recent Enquiries & Active Event Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enquiries awaiting review */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">Enquiries Awaiting Action</h2>
              <p className="text-xs text-slate-500">Approve to automatically generate event</p>
            </div>
            <button
              onClick={() => setActiveView('enquiries')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {newEnquiries.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-lg">
              No pending client enquiries. All incoming briefs have been processed.
            </div>
          ) : (
            <div className="space-y-3">
              {newEnquiries.map(enq => (
                <div
                  key={enq.id}
                  onClick={() => setActiveView('enquiries')}
                  className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      {enq.eventType}
                    </span>
                    <span className="font-mono text-[11px] text-emerald-700 font-semibold">
                      {enq.id}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Client: {enq.clientName}</span>
                    <span>Date: {enq.eventDate}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>Budget: {enq.budget}</span>
                    <span className="font-semibold text-emerald-700">Click to Review →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Operational Events */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">Ongoing Event Projects</h2>
              <p className="text-xs text-slate-500">Execution and vendor coordination</p>
            </div>
            <button
              onClick={() => setActiveView('events')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {activeEvents.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-lg">
              No active events in operations. Approved enquiries will automatically appear here.
            </div>
          ) : (
            <div className="space-y-3">
              {activeEvents.map(evt => (
                <div
                  key={evt.id}
                  onClick={() => setActiveView('events')}
                  className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      {evt.title}
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-700">
                      {evt.overallProgress}%
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all"
                      style={{ width: `${evt.overallProgress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{evt.date} · {evt.venue}</span>
                    <span className="font-semibold text-emerald-700">Manage Operations →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
