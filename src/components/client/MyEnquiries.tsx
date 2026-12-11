import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Enquiry } from '../../types';
import { Clock, CheckCircle2, XCircle, AlertCircle, Calendar, MapPin, Users, DollarSign, ChevronRight, ArrowUpRight } from 'lucide-react';

export const MyEnquiries: React.FC = () => {
  const { clientEnquiries, companies, setActiveView } = useApp();
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const getStatusBadge = (status: Enquiry['status']) => {
    switch (status) {
      case 'submitted':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md">
            <Clock className="w-3 h-3 text-amber-600" />
            Submitted
          </span>
        );
      case 'under_review':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">
            <AlertCircle className="w-3 h-3 text-blue-600" />
            Under Review
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Approved · Event Created
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-md">
            <XCircle className="w-3 h-3 text-rose-600" />
            Rejected
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Event Enquiries
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Track enquiry approvals and manager responses in real-time.
          </p>
        </div>
        <button
          onClick={() => setActiveView('companies')}
          className="self-start sm:self-auto px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors"
        >
          + Submit New Enquiry
        </button>
      </div>

      {clientEnquiries.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No enquiries submitted yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
            Browse our curated event companies to send your first event enquiry.
          </p>
          <button
            onClick={() => setActiveView('companies')}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg"
          >
            Browse Companies
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enquiries List */}
          <div className="lg:col-span-2 space-y-3">
            {clientEnquiries.map(enquiry => {
              const company = companies.find(c => c.id === enquiry.companyId);
              const isSelected = selectedEnquiry?.id === enquiry.id;

              return (
                <div
                  key={enquiry.id}
                  onClick={() => setSelectedEnquiry(enquiry)}
                  className={`bg-white rounded-xl border p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 ring-1 ring-indigo-600 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-600 font-mono">
                          {enquiry.id}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-xs font-semibold text-slate-700">
                          {company?.name || enquiry.companyId}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">
                        {enquiry.eventType}
                      </h3>
                    </div>
                    {getStatusBadge(enquiry.status)}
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
                    <div className="flex items-center gap-1.5 col-span-2 sm:col-span-1">
                      <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                      <span>{enquiry.budget}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2">
                    <div className="text-slate-500 truncate max-w-xs">
                      <MapPin className="w-3 h-3 inline mr-1 text-slate-400" />
                      {enquiry.location}
                    </div>

                    {enquiry.status === 'approved' && enquiry.associatedEventId && (
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          setActiveView('events');
                        }}
                        className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                      >
                        <span>View Active Event ({enquiry.associatedEventId})</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enquiry Detail Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 h-fit sticky top-20">
            {selectedEnquiry ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-xs font-mono text-indigo-600 font-semibold">
                      {selectedEnquiry.id}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      Enquiry Details
                    </h3>
                  </div>
                  {getStatusBadge(selectedEnquiry.status)}
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase tracking-wider font-semibold">
                      Target Company
                    </span>
                    <span className="font-semibold text-slate-900">
                      {companies.find(c => c.id === selectedEnquiry.companyId)?.name} ({selectedEnquiry.companyId})
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase tracking-wider font-semibold">
                      Venue / Destination
                    </span>
                    <span className="text-slate-800">{selectedEnquiry.location}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase tracking-wider font-semibold">
                      Requested Services
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedEnquiry.requiredServices.map(s => (
                        <span key={s} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase tracking-wider font-semibold">
                      Client Brief / Notes
                    </span>
                    <p className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-slate-700 italic">
                      "{selectedEnquiry.notes || 'No extra notes provided.'}"
                    </p>
                  </div>

                  {selectedEnquiry.managerReviewNotes && (
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-indigo-600 block text-[11px] uppercase tracking-wider font-semibold">
                        Event Manager Response
                      </span>
                      <p className="bg-indigo-50/50 p-2.5 rounded-lg border border-indigo-100 text-indigo-950 mt-1">
                        {selectedEnquiry.managerReviewNotes}
                      </p>
                    </div>
                  )}

                  {selectedEnquiry.status === 'approved' && (
                    <div className="pt-3">
                      <button
                        onClick={() => setActiveView('events')}
                        className="w-full py-2 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span>Open Operational Event Tracker</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Select an enquiry from the list to view complete approval status and manager notes.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
