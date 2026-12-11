import React from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, CalendarCheck, Clock, Building2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  const { currentUser, clientEnquiries, clientEvents, companies, setActiveView } = useApp();

  const pendingEnquiries = clientEnquiries.filter(e => e.status === 'submitted' || e.status === 'under_review');
  const activeEvents = clientEvents.filter(e => e.status === 'in_progress' || e.status === 'planning');

  return (
    <div className="space-y-6">
      {/* Welcome Hero Card */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-sm">
        <div className="relative z-10 max-w-2xl">
          <div className="text-xs uppercase tracking-wider text-indigo-300 font-semibold mb-2">
            Client Portal · Multi-Company SaaS
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {currentUser.name}
          </h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Discover premier event companies, submit tailored briefs, track your enquiries through approval, and follow real-time progress on your confirmed events.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => setActiveView('companies')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              <span>Browse Event Companies</span>
            </button>
            <button
              onClick={() => setActiveView('enquiries')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              Track My Enquiries ({clientEnquiries.length})
            </button>
          </div>
        </div>
      </div>

      {/* KPI Overview Metrics (Abstract Section 5: Client Dashboard) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Enquiries
            </span>
            <MessageSquare className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {clientEnquiries.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Across all companies</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pending Enquiries
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {pendingEnquiries.length}
          </div>
          <div className="text-[11px] text-amber-600 mt-1">Awaiting manager review</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Active Events
            </span>
            <CalendarCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {activeEvents.length}
          </div>
          <div className="text-[11px] text-emerald-600 mt-1">Approved & in progress</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Partner Companies
            </span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {companies.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Registered tenants</div>
        </div>
      </div>

      {/* Two Column Section: Active Events preview & Quick Companies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Events Tracker Preview */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Active Events Overview</h2>
              <p className="text-xs text-slate-500">Live operational execution status</p>
            </div>
            <button
              onClick={() => setActiveView('events')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {activeEvents.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-lg">
              No active event in execution currently. Submit an enquiry to get started!
            </div>
          ) : (
            <div className="space-y-4">
              {activeEvents.map(event => {
                const comp = companies.find(c => c.id === event.companyId);
                return (
                  <div
                    key={event.id}
                    onClick={() => setActiveView('events')}
                    className="p-4 rounded-lg border border-slate-200 hover:border-indigo-400 transition-colors cursor-pointer space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">
                        {event.title}
                      </span>
                      <span className="text-xs font-mono text-indigo-600 font-bold">
                        {event.overallProgress}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full transition-all"
                        style={{ width: `${event.overallProgress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{comp?.name} · {event.date}</span>
                      <span className="font-medium text-slate-700">{event.venue}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Featured Companies Ready to Book */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Available Event Companies</h2>
              <p className="text-xs text-slate-500">Multi-tenant management partners</p>
            </div>
            <button
              onClick={() => setActiveView('companies')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {companies.slice(0, 3).map(c => (
              <div
                key={c.id}
                onClick={() => setActiveView('companies')}
                className="p-3 rounded-lg border border-slate-100 bg-slate-50/60 hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900">{c.name}</div>
                  <div className="text-[11px] text-indigo-600 truncate max-w-xs">{c.tagline}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{c.location}</div>
                </div>
                <button className="px-3 py-1 bg-white border border-slate-200 text-xs font-semibold text-slate-800 rounded shadow-2xs hover:bg-indigo-50 hover:text-indigo-600">
                  Enquire
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
