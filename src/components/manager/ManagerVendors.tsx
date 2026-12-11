import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Vendor } from '../../types';
import { Plus, Search, Filter, CheckCircle2, Clock, Phone, Mail, User, ShieldCheck, KeyRound, Copy } from 'lucide-react';

export const ManagerVendors: React.FC = () => {
  const { tenantVendors, currentCompany, addVendor, switchRole } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newVendorIdNotice, setNewVendorIdNotice] = useState<{ id: string; name: string } | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Floral Styling & Decor');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const categories = ['All', ...Array.from(new Set(tenantVendors.map(v => v.category)))];

  const filteredVendors = tenantVendors.filter(v => {
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.vendorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'All' || v.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = addVendor({
      name,
      category,
      contactPerson,
      email,
      phone,
    });

    setNewVendorIdNotice({ id: generatedId, name });
    setIsAddModalOpen(false);

    // Reset form
    setName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Company Vendor Directory</h1>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-mono px-2 py-0.5 rounded border border-emerald-200 font-semibold">
              Tenant: {currentCompany.name} ({currentCompany.id})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Module 2: Maintain authorized service providers. System automatically provisions unique Vendor IDs for activation.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vendor</span>
        </button>
      </div>

      {/* Auto Generated Vendor ID Success Alert */}
      {newVendorIdNotice && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <div className="font-bold text-sm">
                Vendor Added: {newVendorIdNotice.name}
              </div>
              <div className="text-emerald-700 mt-0.5">
                Generated Vendor ID: <strong className="font-mono text-emerald-900 bg-white px-1.5 py-0.5 rounded border border-emerald-300">{newVendorIdNotice.id}</strong>
                <span className="ml-2">(Share this ID with the vendor to activate their account)</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => switchRole('vendor', currentCompany.id, newVendorIdNotice.id)}
            className="px-3 py-1.5 bg-emerald-700 text-white rounded-md font-bold text-xs hover:bg-emerald-800 transition-colors shrink-0"
          >
            Test Vendor Activation Now →
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search vendor name, ID, contact..."
            className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-emerald-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                categoryFilter === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vendor Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Vendor ID</th>
                <th className="py-3 px-4">Vendor & Category</th>
                <th className="py-3 px-4">Contact Person</th>
                <th className="py-3 px-4">Direct Contact</th>
                <th className="py-3 px-4">Activation Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVendors.map(vendor => (
                <tr key={vendor.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700 whitespace-nowrap">
                    {vendor.vendorId}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{vendor.name}</div>
                    <div className="text-[11px] text-slate-500">{vendor.category}</div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">
                    {vendor.contactPerson}
                  </td>
                  <td className="py-3 px-4 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{vendor.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                      <Mail className="w-3 h-3 text-slate-300" />
                      <span>{vendor.email}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    {vendor.isActivated ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Activated
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                        <Clock className="w-3 h-3 text-amber-600" />
                        Pending Activation
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => switchRole('vendor', currentCompany.id, vendor.vendorId)}
                      className="px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded transition-colors whitespace-nowrap"
                      title="Switch view to simulate this vendor"
                    >
                      Login as Vendor →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Vendor Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full border border-slate-200 shadow-xl p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add New Partner Vendor</h3>
              <p className="text-xs text-slate-500">
                A unique Vendor ID (e.g. VEN10xx) will be generated for {currentCompany.name}.
              </p>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Vendor / Agency Business Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Royal Decor Works"
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Category
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                  required
                >
                  {currentCompany.services.map(srv => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                  <option value="Audio Visual & Trussing">Audio Visual & Trussing</option>
                  <option value="Security & Crowd Control">Security & Crowd Control</option>
                  <option value="Hospitality & Transport">Hospitality & Transport</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Person / Lead Coordinator
                </label>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={e => setContactPerson(e.target.value)}
                  placeholder="e.g. Vikram Lal"
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 94470 12345"
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="vendor@example.com"
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm"
                >
                  Register Vendor & Generate ID
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
