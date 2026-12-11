import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Company } from '../../types';
import { X, Send, Calendar, Users, DollarSign, MapPin, Sparkles } from 'lucide-react';

interface Props {
  company: Company;
  onClose: () => void;
  onSuccess: () => void;
}

export const SendEnquiryModal: React.FC<Props> = ({ company, onClose, onSuccess }) => {
  const { submitEnquiry } = useApp();

  const [eventType, setEventType] = useState('Destination Wedding & Reception');
  const [eventDate, setEventDate] = useState('2026-12-15');
  const [location, setLocation] = useState('Grand Palace Convention Resort, Kochi');
  const [guestCount, setGuestCount] = useState<number>(450);
  const [budget, setBudget] = useState('$25,000 (₹20,00,000)');
  const [selectedServices, setSelectedServices] = useState<string[]>([company.services[0], company.services[1]]);
  const [notes, setNotes] = useState('Looking for bespoke floral stage decor with ambient warm lighting and live gourmet banquet.');

  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(selectedServices.filter(s => s !== srv));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      alert('Please select at least one required service.');
      return;
    }

    submitEnquiry({
      companyId: company.id,
      eventType,
      eventDate,
      location,
      guestCount: Number(guestCount),
      budget,
      requiredServices: selectedServices,
      notes,
    });

    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Send Event Enquiry</h3>
            <p className="text-xs text-slate-500">
              Direct enquiry to <span className="font-semibold text-indigo-600">{company.name}</span> ({company.id})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Event Type
              </label>
              <select
                value={eventType}
                onChange={e => setEventType(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-indigo-500"
                required
              >
                <option value="Destination Wedding & Reception">Destination Wedding & Reception</option>
                <option value="Annual Corporate Gala & Summit">Annual Corporate Gala & Summit</option>
                <option value="Product Launch & Keynote">Product Launch & Keynote</option>
                <option value="Music Concert & Cultural Festival">Music Concert & Cultural Festival</option>
                <option value="Milestone Birthday Extravaganza">Milestone Birthday Extravaganza</option>
                <option value="Academic Conference & Exhibition">Academic Conference & Exhibition</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={eventDate}
                  onChange={e => setEventDate(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-indigo-500"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target Venue / Location
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="e.g. Grand Hyatt Waterfront, Kochi"
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-indigo-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Expected Guests
                </label>
                <input
                  type="number"
                  min="20"
                  max="10000"
                  value={guestCount}
                  onChange={e => setGuestCount(Number(e.target.value))}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-indigo-500 font-mono tabular-nums"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Estimated Budget
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                  placeholder="e.g. $20,000"
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-indigo-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Required Services Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Select Required Services from {company.name}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {company.services.map(srv => {
                const isSelected = selectedServices.includes(srv);
                return (
                  <button
                    type="button"
                    key={srv}
                    onClick={() => toggleService(srv)}
                    className={`text-left p-2.5 rounded-lg border text-xs font-medium transition-colors flex items-center justify-between ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/60 text-indigo-900 font-semibold'
                        : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/70'
                    }`}
                  >
                    <span>{srv}</span>
                    <span
                      className={`w-4 h-4 rounded text-[10px] flex items-center justify-center border ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected ? '✓' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Additional Notes / Theme Requirements
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Describe color palette, specific food preferences, VIP handling requirements, or stage sizing..."
              className="w-full text-sm border border-slate-300 rounded-lg p-3 bg-white focus:outline-indigo-500"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Enquiry to {company.name}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
