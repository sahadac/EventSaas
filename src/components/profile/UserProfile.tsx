import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Phone, Mail, KeyRound, CheckCircle2, ShieldCheck } from 'lucide-react';

export const UserProfile: React.FC = () => {
  const { currentUser, updateUserProfile, currentCompany } = useApp();

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [password, setPassword] = useState('••••••••••••');
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      phone,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">User Account Profile</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Module 5B: Personal account settings & credential management for {currentUser.role}.
            </p>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-800 capitalize">
            Role: {currentUser.role}
          </span>
        </div>

        {isSaved && (
          <div className="my-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Profile credentials updated successfully.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {currentUser.vendorId && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assigned Vendor ID (Immutable Key)
              </label>
              <div className="font-mono text-sm font-bold text-amber-800 bg-amber-50/70 border border-amber-200 p-2.5 rounded-lg">
                {currentUser.vendorId}
              </div>
            </div>
          )}

          {currentUser.companyId && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Company / Tenant Affiliation
              </label>
              <div className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-2.5 rounded-lg">
                {currentCompany.name} (Tenant ID: {currentUser.companyId})
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name / Contact Lead
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-indigo-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Direct Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-indigo-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Account Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-indigo-500"
              required
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Role-Based Access Control enforced
            </span>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors shadow-xs"
            >
              Update Credentials
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
