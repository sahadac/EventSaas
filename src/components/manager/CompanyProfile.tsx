import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, MapPin, Mail, Phone, Plus, Trash2, CheckCircle2, Save } from 'lucide-react';

export const CompanyProfile: React.FC = () => {
  const { currentCompany, updateCompanyProfile } = useApp();

  const [name, setName] = useState(currentCompany.name);
  const [tagline, setTagline] = useState(currentCompany.tagline);
  const [description, setDescription] = useState(currentCompany.description);
  const [location, setLocation] = useState(currentCompany.location);
  const [contactEmail, setContactEmail] = useState(currentCompany.contactEmail);
  const [contactPhone, setContactPhone] = useState(currentCompany.contactPhone);
  const [services, setServices] = useState<string[]>([...currentCompany.services]);
  const [newService, setNewService] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (newService.trim() && !services.includes(newService.trim())) {
      setServices([...services, newService.trim()]);
      setNewService('');
    }
  };

  const handleRemoveService = (srvToRemove: string) => {
    setServices(services.filter(s => s !== srvToRemove));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyProfile(currentCompany.id, {
      name,
      tagline,
      description,
      location,
      contactEmail,
      contactPhone,
      services,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">Company Profile Settings</h1>
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Tenant: {currentCompany.id}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Module 2: Manage corporate brand, service catalogue, and public client-facing details.
            </p>
          </div>

          {savedSuccess && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Profile Saved</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-5 pt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Company Name
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Brand Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={e => setTagline(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Company Overview & Bio
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Office Location / Headquarters
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={e => setContactEmail(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                value={contactPhone}
                onChange={e => setContactPhone(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                required
              />
            </div>
          </div>

          {/* Services catalogue */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Services Offered
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {services.map(srv => (
                <span
                  key={srv}
                  className="inline-flex items-center gap-1.5 text-xs bg-slate-100 text-slate-800 px-3 py-1 rounded-lg border border-slate-200"
                >
                  <span>{srv}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveService(srv)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 max-w-md">
              <input
                type="text"
                value={newService}
                onChange={e => setNewService(e.target.value)}
                placeholder="Add service (e.g. Drone Videography)..."
                className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-emerald-500"
              />
              <button
                type="button"
                onClick={handleAddService}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap"
              >
                + Add Service
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Company Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
