import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OperationalEvent, VendorAssignment } from '../../types';
import { AssignVendorModal } from './AssignVendorModal';
import {
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  Clock,
  UserCheck,
  AlertTriangle,
  RotateCw,
  Plus,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  DollarSign
} from 'lucide-react';

export const ManagerEvents: React.FC = () => {
  const {
    tenantEvents,
    tenantAssignments,
    tenantIssues,
    tenantVendors,
    currentCompany,
    updateEventStatus,
    replaceVendorAssignment,
  } = useApp();

  const [selectedEventId, setSelectedEventId] = useState<string>(
    tenantEvents[0]?.id || ''
  );
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [assigningService, setAssigningService] = useState<string>('');

  // Replace vendor state
  const [replacingAssignment, setReplacingAssignment] = useState<VendorAssignment | null>(null);
  const [replacementVendorId, setReplacementVendorId] = useState('');
  const [replacementInstructions, setReplacementInstructions] = useState('');

  const selectedEvent = tenantEvents.find(e => e.id === selectedEventId) || tenantEvents[0];
  const eventAssignments = tenantAssignments.filter(a => a.eventId === selectedEvent?.id);
  const eventIssues = tenantIssues.filter(i => i.eventId === selectedEvent?.id);

  const handleOpenAssignModal = (serviceName?: string) => {
    setAssigningService(serviceName || '');
    setIsAssignModalOpen(true);
  };

  const handleConfirmReplacement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replacingAssignment || !replacementVendorId) return;

    replaceVendorAssignment(
      replacingAssignment.id,
      replacementVendorId,
      replacementInstructions || replacingAssignment.instructions
    );

    setReplacingAssignment(null);
    setReplacementVendorId('');
    setReplacementInstructions('');
  };

  const getStatusBadge = (status: VendorAssignment['status']) => {
    switch (status) {
      case 'pending_acceptance':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
            <Clock className="w-3 h-3 text-amber-500" />
            Pending Acceptance
          </span>
        );
      case 'accepted':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
            <CheckCircle2 className="w-3 h-3 text-blue-500" />
            Accepted
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
            <AlertTriangle className="w-3 h-3 text-rose-500" />
            Rejected by Vendor
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
            <RotateCw className="w-3 h-3 text-indigo-500" />
            In Progress
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Completed
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Event & Vendor Operations</h1>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-mono px-2 py-0.5 rounded border border-emerald-200 font-semibold">
              Tenant: {currentCompany.name} ({currentCompany.id})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Module 4: Manage event execution, assign specialized vendors, monitor live work progress, and replace rejected vendors.
          </p>
        </div>

        {selectedEvent && (
          <button
            onClick={() => handleOpenAssignModal()}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Assign Vendor to Event</span>
          </button>
        )}
      </div>

      {tenantEvents.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No operational events in this company</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
            Go to the Enquiries tab and approve an enquiry to auto-generate an operational event without duplicate entry.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Events Sidebar list */}
          <div className="lg:col-span-1 space-y-2">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-1">
              Events ({tenantEvents.length})
            </div>
            {tenantEvents.map(evt => {
              const isSelected = evt.id === selectedEvent?.id;
              return (
                <button
                  key={evt.id}
                  onClick={() => setSelectedEventId(evt.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/40 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-700">
                    <span>{evt.id}</span>
                    <span className="text-[11px] font-sans font-medium text-slate-500">
                      {evt.date}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-1 line-clamp-1">
                    {evt.title}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                    <span>{evt.guestCount} Pax</span>
                    <span className="font-semibold text-emerald-800 font-mono">
                      {evt.overallProgress}% Done
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Event Detail Workspace */}
          {selectedEvent && (
            <div className="lg:col-span-3 space-y-6">
              {/* Event Card Header */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {selectedEvent.id}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">
                        Derived from approved enquiry <strong>{selectedEvent.enquiryId}</strong>
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-1">
                      {selectedEvent.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Client: <strong className="text-slate-700">{selectedEvent.clientName}</strong> ({selectedEvent.clientContact})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedEvent.status !== 'completed' ? (
                      <button
                        onClick={() => updateEventStatus(selectedEvent.id, 'completed')}
                        className="px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Event Completed</span>
                      </button>
                    ) : (
                      <span className="px-3 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Event Completed</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Key metadata grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-600 bg-slate-50/70 p-3.5 rounded-lg border border-slate-100">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Event Date</span>
                    <span className="font-medium text-slate-900">{selectedEvent.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Venue</span>
                    <span className="font-medium text-slate-900 truncate block">{selectedEvent.venue}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Guest Count</span>
                    <span className="font-medium text-slate-900 font-mono tabular-nums">{selectedEvent.guestCount} Pax</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Client Budget</span>
                    <span className="font-medium text-slate-900">{selectedEvent.budget}</span>
                  </div>
                </div>

                {/* Overall Progress */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Overall Operational Progress (Aggregated from Vendor Deliverables)</span>
                    </span>
                    <span className="font-mono text-emerald-700 text-sm tabular-nums">
                      {selectedEvent.overallProgress}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${selectedEvent.overallProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Vendor Assignment Table / Section (Abstract Section 4 & 6) */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Required Services & Assigned Vendors
                    </h3>
                    <p className="text-xs text-slate-500">
                      Coordinate deliverables. Status updates by vendors automatically recalculate progress.
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenAssignModal()}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Assign Another Vendor</span>
                  </button>
                </div>

                {/* Service Requirement Checklist & Assignments */}
                <div className="space-y-3">
                  {selectedEvent.requiredServices.map(service => {
                    const assignedVendors = eventAssignments.filter(a => a.serviceCategory === service);

                    return (
                      <div
                        key={service}
                        className="p-4 rounded-xl border border-slate-200 bg-white space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-600" />
                            <span>Service: {service}</span>
                          </span>

                          {assignedVendors.length === 0 && (
                            <button
                              onClick={() => handleOpenAssignModal(service)}
                              className="px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md transition-colors"
                            >
                              + Assign Company Vendor
                            </button>
                          )}
                        </div>

                        {assignedVendors.length === 0 ? (
                          <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-500 italic">
                            No vendor assigned yet for this service. Click above to allocate a partner vendor.
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {assignedVendors.map(assignment => (
                              <div
                                key={assignment.id}
                                className="p-3 rounded-lg border border-slate-100 bg-slate-50/60 text-xs flex flex-col md:flex-row md:items-center justify-between gap-3"
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-slate-900">
                                      {assignment.vendorName}
                                    </span>
                                    <span className="font-mono text-[11px] text-slate-500 bg-white border border-slate-200 px-1.5 py-0.2 rounded">
                                      {assignment.vendorId}
                                    </span>
                                    <span className="text-slate-400">·</span>
                                    {getStatusBadge(assignment.status)}
                                  </div>

                                  <p className="text-slate-600 text-[11px]">
                                    <strong>Instructions:</strong> {assignment.instructions}
                                  </p>

                                  {assignment.lastUpdateNote && (
                                    <p className="text-indigo-900 text-[11px] bg-indigo-50/60 px-2 py-1 rounded border border-indigo-100">
                                      <strong>Vendor Work Note:</strong> {assignment.lastUpdateNote}
                                    </p>
                                  )}

                                  {assignment.rejectionReason && (
                                    <p className="text-rose-900 text-[11px] bg-rose-50 px-2 py-1 rounded border border-rose-200">
                                      <strong>Rejection Reason:</strong> {assignment.rejectionReason}
                                    </p>
                                  )}
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                  {/* Progress figure */}
                                  <div className="text-right">
                                    <div className="text-[11px] text-slate-400 font-semibold uppercase">Progress</div>
                                    <div className="font-mono font-bold text-slate-900 tabular-nums">
                                      {assignment.progressPercent}%
                                    </div>
                                  </div>

                                  {/* Replace button if rejected */}
                                  {assignment.status === 'rejected' && (
                                    <button
                                      onClick={() => {
                                        setReplacingAssignment(assignment);
                                        setReplacementInstructions(assignment.instructions);
                                      }}
                                      className="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors flex items-center gap-1"
                                    >
                                      <RotateCw className="w-3 h-3" />
                                      <span>Replace Vendor</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Event Issues Section */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Reported Operational Issues for Event
                    </h3>
                    <p className="text-xs text-slate-500">
                      Vendor reported bottlenecks and material alerts during execution
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 font-mono">
                    {eventIssues.length} issue(s)
                  </span>
                </div>

                {eventIssues.length === 0 ? (
                  <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-lg text-xs text-emerald-800">
                    No active issues reported. Event execution running smoothly according to plan.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {eventIssues.map(issue => (
                      <div
                        key={issue.id}
                        className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 text-xs flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900">{issue.id}</span>
                            <span className="text-slate-400">·</span>
                            <span className="font-semibold text-slate-800">{issue.issueType}</span>
                            <span
                              className={`text-[10px] font-bold uppercase px-1.5 py-0.2 rounded ${
                                issue.priority === 'critical'
                                  ? 'bg-rose-100 text-rose-800'
                                  : issue.priority === 'high'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {issue.priority}
                            </span>
                          </div>
                          <p className="text-slate-600">{issue.description}</p>
                          <div className="text-[11px] text-slate-400">
                            Reported by <strong>{issue.vendorName}</strong> ({issue.vendorId}) at {issue.reportedAt}
                          </div>
                        </div>

                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded capitalize ${
                            issue.status === 'resolved'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {issue.status.replace('_', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Assign Vendor Modal */}
      {isAssignModalOpen && selectedEvent && (
        <AssignVendorModal
          event={selectedEvent}
          defaultService={assigningService}
          onClose={() => setIsAssignModalOpen(false)}
          onSuccess={() => setIsAssignModalOpen(false)}
        />
      )}

      {/* Replace Vendor Modal */}
      {replacingAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full border border-slate-200 shadow-xl p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Replace Rejected Vendor</h3>
            <p className="text-xs text-slate-500">
              Assign an alternative vendor for <strong>{replacingAssignment.serviceCategory}</strong>.
            </p>

            <form onSubmit={handleConfirmReplacement} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Alternative Vendor
                </label>
                <select
                  value={replacementVendorId}
                  onChange={e => setReplacementVendorId(e.target.value)}
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                  required
                >
                  <option value="">-- Choose New Vendor --</option>
                  {tenantVendors
                    .filter(v => v.vendorId !== replacingAssignment.vendorId && v.status === 'active')
                    .map(v => (
                      <option key={v.id} value={v.vendorId}>
                        {v.name} ({v.vendorId})
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Updated Instructions
                </label>
                <textarea
                  rows={3}
                  value={replacementInstructions}
                  onChange={e => setReplacementInstructions(e.target.value)}
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReplacingAssignment(null)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-md shadow-xs"
                >
                  Reassign Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
