import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { VendorAssignment, IssuePriority } from '../../types';
import { X, AlertTriangle, Send } from 'lucide-react';

interface Props {
  assignment: VendorAssignment;
  onClose: () => void;
  onSuccess: () => void;
}

export const ReportIssueModal: React.FC<Props> = ({ assignment, onClose, onSuccess }) => {
  const { reportIssue } = useApp();

  const [issueType, setIssueType] = useState('Material Delay');
  const [priority, setPriority] = useState<IssuePriority>('high');
  const [description, setDescription] = useState(
    'Cargo dispatch delayed at transit hub. Requesting manager guidance for approved alternate supplier or timeline adjustment.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    reportIssue({
      eventId: assignment.eventId,
      issueType,
      priority,
      description,
    });

    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-xl max-w-lg w-full border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-rose-50/40">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <div>
              <h3 className="text-base font-bold text-slate-900">Report Operational Issue</h3>
              <p className="text-xs text-slate-500">
                Event: {assignment.eventTitle} ({assignment.eventId})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Issue Classification
              </label>
              <select
                value={issueType}
                onChange={e => setIssueType(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-rose-500"
                required
              >
                <option value="Material Delay">Material Delay</option>
                <option value="Equipment Malfunction">Equipment Malfunction</option>
                <option value="Venue Access Blocked">Venue Access Blocked</option>
                <option value="Weather Disruption">Weather Disruption</option>
                <option value="Client Change Request">Client Change Request</option>
                <option value="Power / Technical Failure">Power / Technical Failure</option>
                <option value="Staff Shortage">Staff Shortage</option>
                <option value="Other Operational Bottleneck">Other Operational Bottleneck</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as IssuePriority)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-rose-500 font-semibold"
                required
              >
                <option value="low">Low - Informational</option>
                <option value="medium">Medium - Action Needed Soon</option>
                <option value="high">High - Immediate Attention Required</option>
                <option value="critical">Critical - Event Timeline At Risk</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Problem Description & Impact
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="State what occurred, missing items, timeline impact, and recommended workaround..."
              className="w-full text-xs border border-slate-300 rounded-lg p-3 bg-white focus:outline-rose-500 leading-relaxed"
              required
            />
          </div>

          <p className="text-[11px] text-slate-400">
            * This dispatch notifies the Event Manager directly in their Operational Dashboard. Status will track from <em>Reported → Manager Reviewing → Resolved</em>.
          </p>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Dispatch Issue Alert to Manager</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
