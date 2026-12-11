import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OperationalIssue, IssueStatus } from '../../types';
import { AlertTriangle, CheckCircle2, Clock, MessageSquare, ShieldAlert, Sparkles, Filter } from 'lucide-react';

export const ManagerIssues: React.FC = () => {
  const { tenantIssues, currentCompany, updateIssueStatus } = useApp();

  const [selectedIssue, setSelectedIssue] = useState<OperationalIssue | null>(null);
  const [resolutionText, setResolutionText] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const filteredIssues = tenantIssues.filter(i => {
    return priorityFilter === 'All' || i.priority === priorityFilter.toLowerCase();
  });

  const handleStartReview = (issue: OperationalIssue) => {
    updateIssueStatus(issue.id, 'manager_reviewing', 'Manager is coordinating with logistics and venue management.');
    setSelectedIssue(prev => (prev?.id === issue.id ? { ...prev, status: 'manager_reviewing' } : prev));
  };

  const handleResolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue) return;

    updateIssueStatus(
      selectedIssue.id,
      'resolved',
      resolutionText || 'Material substitution confirmed with client coordinator; logistics delay rectified.'
    );

    setSelectedIssue(null);
    setResolutionText('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Operational Issues & Resolution</h1>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-mono px-2 py-0.5 rounded border border-emerald-200 font-semibold">
              Tenant: {currentCompany.name} ({currentCompany.id})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Module 5A: Review critical bottlenecks reported by vendors during execution and dispatch resolution directives.
          </p>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          {['All', 'Critical', 'High', 'Medium', 'Low'].map(p => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                priorityFilter === p
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Abstract Clarification Note Banner */}
      <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl text-xs text-indigo-950 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">Academic Principle (Module 5A Distinction):</strong>
          <span className="text-indigo-900 ml-1">
            Work Status (Pending → Accepted → In Progress → Completed) measures task milestone progress, whereas Issue Status (Reported → Manager Reviewing → Resolved) tracks problem condition. Both operate independently.
          </span>
        </div>
      </div>

      {filteredIssues.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">Zero open operational issues</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            All vendor assignments for {currentCompany.name} are executing without reported delays or equipment bottlenecks.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Issue List */}
          <div className="lg:col-span-2 space-y-3">
            {filteredIssues.map(issue => {
              const isSelected = selectedIssue?.id === issue.id;

              return (
                <div
                  key={issue.id}
                  onClick={() => {
                    setSelectedIssue(issue);
                    setResolutionText(issue.resolutionNotes || '');
                  }}
                  className={`bg-white rounded-xl border p-5 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-emerald-600 ring-1 ring-emerald-600 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-900">
                        {issue.id}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                          issue.priority === 'critical'
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : issue.priority === 'high'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {issue.priority} Priority
                      </span>
                    </div>

                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded capitalize ${
                        issue.status === 'resolved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : issue.status === 'manager_reviewing'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {issue.status.replace('_', ' ')}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mt-2">
                    {issue.issueType}: {issue.description.slice(0, 75)}...
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500 mt-3 pt-2.5 border-t border-slate-100">
                    <div>
                      Event: <strong className="text-slate-700">{issue.eventTitle}</strong>
                    </div>
                    <div>
                      Vendor: <strong className="text-slate-700">{issue.vendorName}</strong> ({issue.vendorId})
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Issue Resolution Drawer */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 h-fit sticky top-20">
            {selectedIssue ? (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-emerald-700">
                      {selectedIssue.id}
                    </span>
                    <span className="text-xs text-slate-400">{selectedIssue.reportedAt}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {selectedIssue.issueType}
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase font-semibold">
                      Full Description from Vendor
                    </span>
                    <p className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-slate-800 leading-relaxed mt-1">
                      "{selectedIssue.description}"
                    </p>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] uppercase font-semibold">
                      Reported By
                    </span>
                    <div className="font-medium text-slate-900">
                      {selectedIssue.vendorName} ({selectedIssue.vendorId})
                    </div>
                  </div>

                  {selectedIssue.status !== 'resolved' ? (
                    <form onSubmit={handleResolve} className="space-y-3 pt-2 border-t border-slate-100">
                      {selectedIssue.status === 'reported' && (
                        <button
                          type="button"
                          onClick={() => handleStartReview(selectedIssue)}
                          className="w-full py-2 px-3 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
                        >
                          Acknowledge & Mark Under Review
                        </button>
                      )}

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">
                          Manager Resolution Action & Directive
                        </label>
                        <textarea
                          rows={3}
                          value={resolutionText}
                          onChange={e => setResolutionText(e.target.value)}
                          placeholder="Detail your resolution instruction to the vendor..."
                          className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 px-4 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm Issue Resolved</span>
                      </button>
                    </form>
                  ) : (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 mt-2 space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Issue Resolved</span>
                      </div>
                      <div className="text-[11px] text-emerald-800">
                        {selectedIssue.resolutionNotes}
                      </div>
                      <div className="text-[10px] text-emerald-600 mt-1">
                        Resolved at: {selectedIssue.resolvedAt}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Select an issue from the list to review the description and submit resolution directives.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
