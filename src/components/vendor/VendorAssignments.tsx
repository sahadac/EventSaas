import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { VendorAssignment, AssignmentStatus } from '../../types';
import { ReportIssueModal } from './ReportIssueModal';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  XCircle,
  RotateCw,
  AlertTriangle,
  Clock,
  Sparkles,
  Send,
  ShieldCheck,
  Check
} from 'lucide-react';

export const VendorAssignments: React.FC = () => {
  const {
    currentUser,
    vendorAssignments,
    respondToAssignment,
    updateWorkProgress,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'active' | 'completed'>('all');
  const [issueReportingAssignment, setIssueReportingAssignment] = useState<VendorAssignment | null>(null);
  const [rejectingAssignment, setRejectingAssignment] = useState<VendorAssignment | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [editingProgressId, setEditingProgressId] = useState<string | null>(null);
  const [customProgress, setCustomProgress] = useState<number>(0);
  const [progressNote, setProgressNote] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);

  const filteredAssignments = vendorAssignments.filter(a => {
    if (activeTab === 'pending') return a.status === 'pending_acceptance';
    if (activeTab === 'active') return a.status === 'accepted' || a.status === 'in_progress';
    if (activeTab === 'completed') return a.status === 'completed';
    return true;
  });

  const handleAccept = (assignmentId: string) => {
    respondToAssignment(assignmentId, 'accept');
    setToast('Assignment accepted! You can now commence operational execution.');
    setTimeout(() => setToast(null), 4000);
  };

  const handleRejectConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingAssignment) return;

    respondToAssignment(rejectingAssignment.id, 'reject', rejectionReason || 'Schedule conflict with another booking.');
    setRejectingAssignment(null);
    setRejectionReason('');
    setToast('Assignment declined. The Event Manager has been notified to appoint an alternative vendor.');
    setTimeout(() => setToast(null), 4000);
  };

  const handleSaveProgress = (assignment: VendorAssignment) => {
    const isNowComplete = customProgress === 100;
    const newStatus: AssignmentStatus = isNowComplete ? 'completed' : 'in_progress';

    updateWorkProgress(assignment.id, newStatus, customProgress, progressNote);
    setEditingProgressId(null);
    setProgressNote('');
    setToast(`Work progress updated to ${customProgress}%. Event Manager dashboard notified.`);
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toast && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-emerald-700 hover:text-emerald-900 font-bold">
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Assigned Events & Work Orders</h1>
            <span className="text-xs bg-amber-50 text-amber-800 font-mono px-2 py-0.5 rounded border border-amber-200 font-semibold">
              Vendor: {currentUser.name} ({currentUser.vendorId || 'VEN1025'})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Module 4: Review project work orders, accept assignments, update milestone completion, and report operational hurdles.
          </p>
        </div>

        {/* Confidentiality Reminder */}
        <div className="text-xs text-slate-500 flex items-center gap-1.5 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Vendor View: Private client budgets & internal costs securely hidden.</span>
        </div>
      </div>

      {/* Segmented Filter */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            activeTab === 'all'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All Orders ({vendorAssignments.length})
        </button>
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            activeTab === 'pending'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Pending Acceptance ({vendorAssignments.filter(a => a.status === 'pending_acceptance').length})
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            activeTab === 'active'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          In Progress ({vendorAssignments.filter(a => a.status === 'accepted' || a.status === 'in_progress').length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            activeTab === 'completed'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Completed ({vendorAssignments.filter(a => a.status === 'completed').length})
        </button>
      </div>

      {filteredAssignments.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No work orders in this section</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            Work orders assigned to vendor ID <strong>{currentUser.vendorId || 'VEN1025'}</strong> by the Event Manager will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAssignments.map(assignment => {
            const isEditing = editingProgressId === assignment.id;

            return (
              <div
                key={assignment.id}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs"
              >
                {/* Top Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        {assignment.id}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                        Service: {assignment.serviceCategory}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 mt-1">
                      {assignment.eventTitle}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded capitalize ${
                        assignment.status === 'completed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : assignment.status === 'in_progress'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : assignment.status === 'accepted'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : assignment.status === 'rejected'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {assignment.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Key parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 bg-slate-50/70 p-3.5 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Execution Date</span>
                      <span className="font-medium text-slate-900">{assignment.eventDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Event Venue</span>
                      <span className="font-medium text-slate-900">{assignment.eventVenue}</span>
                    </div>
                  </div>
                </div>

                {/* Manager Instructions */}
                <div>
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1">
                    Manager Deliverable Instructions
                  </span>
                  <div className="p-3 bg-indigo-50/40 rounded-lg border border-indigo-100 text-xs text-slate-800 leading-relaxed">
                    {assignment.instructions}
                  </div>
                </div>

                {/* Last Update Note if any */}
                {assignment.lastUpdateNote && (
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                      Latest Progress Log
                    </span>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 italic">
                      "{assignment.lastUpdateNote}"
                    </div>
                  </div>
                )}

                {/* Progress Bar & Status Controls */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700">Deliverable Completion</span>
                    <span className="font-mono text-indigo-600 tabular-nums font-bold">
                      {assignment.progressPercent}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${assignment.progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Action Toolbar */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  {/* Left: Report Issue Button */}
                  <button
                    onClick={() => setIssueReportingAssignment(assignment)}
                    className="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Report Operational Issue</span>
                  </button>

                  {/* Right: Operational Acceptance or Progress Updating */}
                  <div className="flex items-center gap-2">
                    {assignment.status === 'pending_acceptance' && (
                      <>
                        <button
                          onClick={() => setRejectingAssignment(assignment)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 border border-rose-200 rounded-lg transition-colors"
                        >
                          Decline Assignment
                        </button>
                        <button
                          onClick={() => handleAccept(assignment.id)}
                          className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept Assignment</span>
                        </button>
                      </>
                    )}

                    {(assignment.status === 'accepted' || assignment.status === 'in_progress') && (
                      <>
                        {!isEditing ? (
                          <button
                            onClick={() => {
                              setEditingProgressId(assignment.id);
                              setCustomProgress(assignment.progressPercent || 25);
                              setProgressNote(assignment.lastUpdateNote || '');
                            }}
                            className="px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5"
                          >
                            <RotateCw className="w-3.5 h-3.5" />
                            <span>Update Work Progress</span>
                          </button>
                        ) : (
                          <div className="w-full sm:w-auto p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 mt-2">
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="font-semibold text-slate-800">Set Work Progress:</span>
                              <div className="flex gap-1.5">
                                {[25, 50, 75, 100].map(val => (
                                  <button
                                    key={val}
                                    type="button"
                                    onClick={() => setCustomProgress(val)}
                                    className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-colors ${
                                      customProgress === val
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-white border border-slate-300 text-slate-700'
                                    }`}
                                  >
                                    {val}%
                                  </button>
                                ))}
                              </div>
                            </div>

                            <input
                              type="text"
                              value={progressNote}
                              onChange={e => setProgressNote(e.target.value)}
                              placeholder="Brief progress note (e.g. Stage scaffolding completed)..."
                              className="w-full text-xs border border-slate-300 rounded-lg p-2 bg-white"
                            />

                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setEditingProgressId(null)}
                                className="px-3 py-1 text-xs text-slate-600 hover:bg-slate-200 rounded"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleSaveProgress(assignment)}
                                className="px-4 py-1 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded shadow-xs"
                              >
                                Save & Sync Progress
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {assignment.status === 'completed' && (
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>All Deliverables Finalized</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Report Issue Modal */}
      {issueReportingAssignment && (
        <ReportIssueModal
          assignment={issueReportingAssignment}
          onClose={() => setIssueReportingAssignment(null)}
          onSuccess={() => {
            setIssueReportingAssignment(null);
            setToast('Operational issue alert dispatched to Event Manager.');
            setTimeout(() => setToast(null), 4000);
          }}
        />
      )}

      {/* Rejection Modal */}
      {rejectingAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full border border-slate-200 shadow-xl p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Decline Event Work Order</h3>
            <p className="text-xs text-slate-500">
              Provide reason for Event Manager regarding <strong>{rejectingAssignment.serviceCategory}</strong>.
            </p>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={e => setRejectionReason(e.target.value)}
              placeholder="e.g. Fully committed with another wedding on this date..."
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-rose-500"
              required
            />
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRejectingAssignment(null)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleRejectConfirm}
                className="px-4 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-md shadow-xs"
              >
                Confirm Decline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
