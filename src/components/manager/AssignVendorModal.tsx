import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OperationalEvent, Vendor } from '../../types';
import { X, UserPlus, AlertCircle } from 'lucide-react';

interface Props {
  event: OperationalEvent;
  defaultService?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const AssignVendorModal: React.FC<Props> = ({
  event,
  defaultService,
  onClose,
  onSuccess,
}) => {
  const { tenantVendors, assignVendorToEvent } = useApp();

  const [serviceCategory, setServiceCategory] = useState<string>(
    defaultService || event.requiredServices[0] || 'Floral Styling & Decor'
  );
  const [selectedVendorId, setSelectedVendorId] = useState<string>('');
  const [instructions, setInstructions] = useState<string>(
    'Ensure all setup is fully verified 4 hours prior to guest arrival. Coordinate delivery gates with convention logistics staff.'
  );

  // Available active vendors for this company
  const activeVendors = tenantVendors.filter(v => v.status === 'active');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVendorId) {
      alert('Please select a vendor to assign.');
      return;
    }

    assignVendorToEvent({
      eventId: event.id,
      vendorId: selectedVendorId,
      serviceCategory,
      instructions,
    });

    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-xl max-w-lg w-full border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h3 className="text-base font-bold text-slate-900">Assign Vendor to Event</h3>
            <p className="text-xs text-slate-500">
              {event.title} ({event.id})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Required Service Category
            </label>
            <select
              value={serviceCategory}
              onChange={e => setServiceCategory(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-emerald-500"
              required
            >
              {event.requiredServices.map(srv => (
                <option key={srv} value={srv}>
                  {srv}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Company Vendor (Tenant-Isolated)
            </label>
            {activeVendors.length === 0 ? (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
                No active vendors found in your company registry. Add a vendor in the Vendors tab first.
              </div>
            ) : (
              <select
                value={selectedVendorId}
                onChange={e => setSelectedVendorId(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-emerald-500"
                required
              >
                <option value="">-- Choose Vendor --</option>
                {activeVendors.map(v => (
                  <option key={v.id} value={v.vendorId}>
                    {v.name} ({v.vendorId} · {v.category})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Operational Instructions & Deliverables
            </label>
            <textarea
              rows={4}
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
              placeholder="Specify setup timelines, equipment specs, delivery gates, safety protocols..."
              className="w-full text-xs border border-slate-300 rounded-lg p-3 bg-white focus:outline-emerald-500"
              required
            />
            <p className="text-[11px] text-slate-400 mt-1">
              * Note: The vendor will see these instructions upon logging in with their Vendor ID. Client budget remains private.
            </p>
          </div>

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
              disabled={activeVendors.length === 0}
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Issue Assignment Order</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
