import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Enquiry } from '../../types';
import { Clock, CheckCircle2, XCircle, AlertCircle, Calendar, Users, DollarSign, MapPin, Eye, ArrowRight, ShieldCheck } from 'lucide-react';

export const ManagerEnquiries: React.FC = () => {
  const { tenantEnquiries, currentCompany, updateEnquiryStatus, setActiveView } = useApp();
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleApprove = (enquiry: Enquiry) => {
    updateEnquiryStatus(enquiry.id, 'approved', reviewNotes || 'Approved by Event Manager. Operational event project generated.');
    setActionNotice(`Enquiry ${enquiry.id} approved! Operational event created in the Events operational module.`);
    setSelectedEnquiry(null);
    setReviewNotes('');
    setTimeout(() => setActionNotice(null), 5000);
  };

  const handleReject = () => {
    if (!selectedEnquiry) return;
    updateEnquiryStatus(selectedEnquiry.id, 'rejected', rejectionReason || 'Capacity constraints for target date.');
    setIsRejectModalOpen(false);
    setSelectedEnquiry(null);
    setRejectionReason('');
    setActionNotice('Enquiry marked as rejected with explanation provided to client.');
    setTimeout(() => setActionNotice(null), 4000);
  };

  const handleMarkUnderReview = (enquiry: Enquiry) => {
    updateEnquiryStatus(enquiry.id, 'under_review', 'Manager is currently verifying vendor availability and venue feasibility.');
    setSelectedEnquiry(prev => (prev?.id === enquiry.id ? { ...prev, status: 'under_review' } : prev));
  };

  return (
    <div className="space-y-6">
      {/* Tenant Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Client Enquiries Review</h1>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-mono px-2 py-0.5 rounded border border-emerald-200 font-semibold">
              Tenant: {currentCompany.name} ({currentCompany.id})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Module 3: Review incoming enquiries, verify feasibility, and approve to auto-generate operational events.
          </p>
        </div>
        <div className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Restricted to {currentCompany.id} records only</span>
        </div>
      </div>

      {actionNotice && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionNotice}</span>
          </div>
          <button
            onClick={() => setActiveView('events')}
            className="font-bold underline text-emerald-700 hover:text-emerald-900 ml-4"
          >
            Go to Events Operations →
          </button>
        </div>
      )}

      {tenantEnquiries.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No enquiries received for this company yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
            Switch to the Client role using the presenter toolbar above to submit a live enquiry to {currentCompany.name}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enquiries Table/Cards */}
          <div className="lg:col-span-2 space-y-3">
            {tenantEnquiries.map(enquiry => {
              const isSelected = selectedEnquiry?.id === enquiry.id;
              return (
                <div
                  key={enquiry.id}
                  onClick={() => {
                    setSelectedEnquiry(enquiry);
                    setReviewNotes(enquiry.managerReviewNotes || '');
                  }}
                  className={`bg-white rounded-xl border p-5 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-emerald-600 ring-1 ring-emerald-600 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-emerald-700">
                          {enquiry.id}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-xs font-semibold text-slate-900">
                          Client: {enquiry.clientName}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">
                        {enquiry.eventType}
                      </h3>
                    </div>

                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-md capitalize ${
                        enquiry.status === 'approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : enquiry.status === 'under_review'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : enquiry.status === 'rejected'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {enquiry.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-600 my-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{enquiry.eventDate}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-mono tabular-nums">{enquiry.guestCount} Guests</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                      <span>Budget: {enquiry.budget}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 text-slate-500">
                    <span className="truncate max-w-sm">
                      <MapPin className="w-3 h-3 inline mr-1 text-slate-400" />
                      {enquiry.location}
                    </span>
                    <span className="text-slate-400 text-[11px]">Submitted {enquiry.createdAt}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action & Review Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 h-fit sticky top-20">
            {selectedEnquiry ? (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-emerald-700">
                      {selectedEnquiry.id}
                    </span>
                    <span className="text-xs text-slate-400">{selectedEnquiry.createdAt}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    Review Client Brief
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase font-semibold">
                      Client Contact
                    </span>
                    <div className="text-slate-900 font-medium">
                      {selectedEnquiry.clientName} · {selectedEnquiry.clientPhone}
                    </div>
                    <div className="text-slate-500">{selectedEnquiry.clientEmail}</div>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase font-semibold">
                      Requested Services
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedEnquiry.requiredServices.map(s => (
                        <span key={s} className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase font-semibold">
                      Client Requirement Notes
                    </span>
                    <p className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-slate-700 italic">
                      "{selectedEnquiry.notes}"
                    </p>
                  </div>

                  {/* Manager Notes Input */}
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      Manager Review Remarks
                    </label>
                    <textarea
                      rows={3}
                      value={reviewNotes}
                      onChange={e => setReviewNotes(e.target.value)}
                      placeholder="Add assessment notes or vendor allocation readiness..."
                      className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                    />
                  </div>

                  {/* Review Actions */}
                  {selectedEnquiry.status !== 'approved' && selectedEnquiry.status !== 'rejected' && (
                    <div className="pt-2 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        {selectedEnquiry.status === 'submitted' && (
                          <button
                            type="button"
                            onClick={() => handleMarkUnderReview(selectedEnquiry)}
                            className="w-full py-2 px-3 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
                          >
                            Mark Under Review
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setIsRejectModalOpen(true)}
                          className="w-full py-2 px-3 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors"
                        >
                          Reject Enquiry
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApprove(selectedEnquiry)}
                        className="w-full py-2.5 px-4 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve & Convert to Event Project</span>
                      </button>
                    </div>
                  )}

                  {selectedEnquiry.status === 'approved' && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900">
                      <div className="font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Approved & Operational</span>
                      </div>
                      <div className="text-[11px] mt-1">
                        Event ID: <strong>{selectedEnquiry.associatedEventId}</strong>
                      </div>
                      <button
                        onClick={() => setActiveView('events')}
                        className="mt-2 text-xs font-semibold text-emerald-700 underline block"
                      >
                        Manage in Events Operations →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Select an enquiry to review details, update status, or approve into an event.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reject Reason Modal */}
      {isRejectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full border border-slate-200 shadow-xl p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Reject Enquiry</h3>
            <p className="text-xs text-slate-500">
              Provide feedback or explanation for client {selectedEnquiry?.clientName}.
            </p>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={e => setRejectionReason(e.target.value)}
              placeholder="e.g. Venue capacity exceeded, fully booked for target date..."
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-rose-500"
            />
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setIsRejectModalOpen(false)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="px-4 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-md shadow-xs"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
