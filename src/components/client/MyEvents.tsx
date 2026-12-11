import React from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, MapPin, Users, CheckCircle2, Clock, Sparkles, PhoneCall, ShieldCheck } from 'lucide-react';

export const MyEvents: React.FC = () => {
  const { clientEvents, companies, assignments, setActiveView } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          My Approved Events
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          High-level operational milestone tracking for your confirmed events.
        </p>
      </div>

      {clientEvents.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No active events yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
            Once an event company approves your submitted enquiry, it will automatically appear here as an active event project.
          </p>
          <button
            onClick={() => setActiveView('enquiries')}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg"
          >
            Check Enquiries Status
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {clientEvents.map(event => {
            const company = companies.find(c => c.id === event.companyId);
            const eventAssignments = assignments.filter(a => a.eventId === event.id);

            return (
              <div
                key={event.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs p-6 space-y-6"
              >
                {/* Event Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        {event.id}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-semibold text-slate-700">
                        Managed by {company?.name} ({company?.id})
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-1">
                      {event.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
                        event.status === 'completed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}
                    >
                      Status: {event.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Key Details Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 bg-slate-50/70 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-semibold uppercase">Event Date</div>
                      <div className="text-slate-900 font-medium">{event.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-semibold uppercase">Venue</div>
                      <div className="text-slate-900 font-medium truncate">{event.venue}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-600 shrink-0" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-semibold uppercase">Guest Count</div>
                      <div className="text-slate-900 font-medium font-mono tabular-nums">{event.guestCount} Attendees</div>
                    </div>
                  </div>
                </div>

                {/* Overall Operational Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Overall Event Execution Progress</span>
                    </span>
                    <span className="text-indigo-600 font-mono text-sm tabular-nums">
                      {event.overallProgress}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${event.overallProgress}%` }}
                    />
                  </div>
                </div>

                {/* Service Coordination Status */}
                <div className="border-t border-slate-100 pt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Confirmed Services Coordination
                    </h3>
                    <span className="text-[11px] text-slate-400 italic">
                      High-level status (Confidential vendor rate cards hidden)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {event.requiredServices.map(srv => {
                      const assignment = eventAssignments.find(a => a.serviceCategory === srv);
                      const isComplete = assignment?.status === 'completed';
                      const isInProgress = assignment?.status === 'in_progress';
                      const isAssigned = !!assignment;

                      return (
                        <div
                          key={srv}
                          className="p-3 bg-white rounded-lg border border-slate-200 text-xs flex items-center justify-between"
                        >
                          <div>
                            <span className="font-semibold text-slate-900 block">{srv}</span>
                            <span className="text-[11px] text-slate-500">
                              {isComplete
                                ? '✓ Work completed & ready'
                                : isInProgress
                                ? '⟳ Operations in progress'
                                : isAssigned
                                ? 'Lead vendor appointed'
                                : 'Arranging vendor partner'}
                            </span>
                          </div>
                          {isComplete ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Coordinator Hotline Footer */}
                <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Multi-tenant security isolation active. Your private data is strictly protected.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Dedicated Manager: <strong className="text-slate-800">{company?.contactPhone}</strong></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
