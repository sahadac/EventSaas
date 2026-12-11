import React from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Clock, RotateCw, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';

export const VendorDashboard: React.FC = () => {
  const { currentUser, vendorAssignments, vendorIssues, currentCompany, setActiveView } = useApp();

  const pendingAssignments = vendorAssignments.filter(a => a.status === 'pending_acceptance');
  const inProgressWork = vendorAssignments.filter(a => a.status === 'in_progress' || a.status === 'accepted');
  const completedWork = vendorAssignments.filter(a => a.status === 'completed');
  const openIssues = vendorIssues.filter(i => i.status !== 'resolved');

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-amber-950 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-xs border border-slate-800">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase tracking-wider text-amber-400 font-bold bg-amber-950/80 border border-amber-800/80 px-2 py-0.5 rounded font-mono">
              Vendor Portal · {currentUser.vendorId || 'VEN1025'}
            </span>
            <span className="text-xs text-slate-400">
              Company Partner: {currentCompany.name} ({currentCompany.id})
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Vendor Workspace: {currentUser.name}
          </h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Review event allocations, accept work orders, log live progress milestones, and report on-site operational bottlenecks directly to the Event Manager.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => setActiveView('assigned-events')}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Manage Assigned Work Orders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveView('activation')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Activate Another Vendor ID</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Overview Grid (Abstract Section 5: Vendor Dashboard) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div
          onClick={() => setActiveView('assigned-events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-amber-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Assigned Events
            </span>
            <Calendar className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {vendorAssignments.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Total work orders</div>
        </div>

        <div
          onClick={() => setActiveView('assigned-events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-amber-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pending Orders
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-700 mt-2 font-mono tabular-nums">
            {pendingAssignments.length}
          </div>
          <div className="text-[11px] text-amber-600 mt-1">Requires acceptance</div>
        </div>

        <div
          onClick={() => setActiveView('assigned-events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              In Progress
            </span>
            <RotateCw className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-indigo-700 mt-2 font-mono tabular-nums">
            {inProgressWork.length}
          </div>
          <div className="text-[11px] text-indigo-600 mt-1">Active on-site work</div>
        </div>

        <div
          onClick={() => setActiveView('assigned-events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Completed
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 mt-2 font-mono tabular-nums">
            {completedWork.length}
          </div>
          <div className="text-[11px] text-emerald-600 mt-1">Finalized deliverables</div>
        </div>

        <div
          onClick={() => setActiveView('assigned-events')}
          className="bg-white p-5 rounded-xl border border-slate-200 hover:border-rose-300 transition-colors cursor-pointer shadow-xs col-span-2 lg:col-span-1"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Reported Issues
            </span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-bold text-rose-700 mt-2 font-mono tabular-nums">
            {openIssues.length}
          </div>
          <div className="text-[11px] text-rose-600 mt-1">Logged with manager</div>
        </div>
      </div>

      {/* Pending Action Notification if any */}
      {pendingAssignments.length > 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 text-amber-950 rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              You have <strong>{pendingAssignments.length} new work order assignment(s)</strong> awaiting your formal acceptance.
            </span>
          </div>
          <button
            onClick={() => setActiveView('assigned-events')}
            className="px-3 py-1.5 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 self-start sm:self-auto"
          >
            Review & Accept Orders →
          </button>
        </div>
      )}

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Work Orders */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">Current Work Orders</h2>
              <p className="text-xs text-slate-500">Live deliverables requiring updates</p>
            </div>
            <button
              onClick={() => setActiveView('assigned-events')}
              className="text-xs font-semibold text-amber-700 hover:text-amber-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {vendorAssignments.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-lg">
              No assignments assigned to your vendor ID yet.
            </div>
          ) : (
            <div className="space-y-3">
              {vendorAssignments.map(as => (
                <div
                  key={as.id}
                  onClick={() => setActiveView('assigned-events')}
                  className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      {as.eventTitle}
                    </span>
                    <span className="font-mono text-xs font-bold text-indigo-700">
                      {as.progressPercent}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Category: {as.serviceCategory}</span>
                    <span>Date: {as.eventDate}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Operational Issues Logged */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">Field Issues Status</h2>
              <p className="text-xs text-slate-500">Track resolution feedback from Event Manager</p>
            </div>
          </div>

          {vendorIssues.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-lg">
              No operational issues logged. Everything progressing normally.
            </div>
          ) : (
            <div className="space-y-3">
              {vendorIssues.map(iss => (
                <div
                  key={iss.id}
                  className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">
                      {iss.issueType}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        iss.status === 'resolved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {iss.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{iss.description}</p>
                  {iss.resolutionNotes && (
                    <div className="p-2 bg-emerald-50 rounded border border-emerald-100 text-[11px] text-emerald-900 font-medium">
                      Manager Resolution: {iss.resolutionNotes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
