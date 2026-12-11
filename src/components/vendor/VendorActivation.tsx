import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KeyRound, CheckCircle2, ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';

export const VendorActivation: React.FC = () => {
  const { vendors, activateVendorAccount, switchRole } = useApp();

  const [vendorId, setVendorId] = useState('VEN1027');
  const [contactName, setContactName] = useState('Karan Mehra');
  const [phone, setPhone] = useState('+91 98110 77889');
  const [password, setPassword] = useState('vendorPass123!');
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  // List of pending activation vendors for easy testing
  const pendingVendors = vendors.filter(v => !v.isActivated);

  const handleActivation = (e: React.FormEvent) => {
    e.preventDefault();
    const res = activateVendorAccount(vendorId, contactName, phone);
    setResult(res);
  };

  const handleQuickFill = (vId: string, name: string, ph: string) => {
    setVendorId(vId);
    setContactName(name);
    setPhone(ph);
    setResult(null);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Vendor Account Activation</h1>
            <p className="text-xs text-slate-500">
              Module 1 & 2: Activate your corporate vendor profile using the unique Vendor ID issued by your Event Manager.
            </p>
          </div>
        </div>

        {/* Quick Demo Assist */}
        {pendingVendors.length > 0 && (
          <div className="mt-5 p-4 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-950 space-y-2">
            <div className="font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Available Unactivated Vendor IDs in System (Demo Testing):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {pendingVendors.map(pv => (
                <button
                  key={pv.id}
                  onClick={() => handleQuickFill(pv.vendorId, pv.contactPerson, pv.phone)}
                  className="px-2.5 py-1 bg-white border border-amber-300 rounded font-mono font-bold text-amber-900 hover:bg-amber-100 transition-colors"
                >
                  {pv.vendorId} ({pv.name})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Activation Result Notification */}
        {result && (
          <div
            className={`mt-4 p-4 rounded-xl border text-xs flex items-center justify-between ${
              result.success
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-2">
              {result.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{result.message}</span>
            </div>
            {result.success && (
              <button
                onClick={() => switchRole('vendor', undefined, vendorId)}
                className="px-3 py-1 bg-emerald-700 text-white rounded font-bold hover:bg-emerald-800 transition-colors whitespace-nowrap ml-3"
              >
                Log In as This Vendor →
              </button>
            )}
          </div>
        )}

        {/* Activation Form */}
        <form onSubmit={handleActivation} className="space-y-4 pt-5 mt-4 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Manager-Provided Vendor ID
            </label>
            <div className="relative">
              <input
                type="text"
                value={vendorId}
                onChange={e => setVendorId(e.target.value.toUpperCase())}
                placeholder="e.g. VEN1025"
                className="w-full text-sm font-mono font-bold tracking-wider uppercase border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-amber-500"
                required
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Issued by your event company manager when registered in their vendor directory.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Authorized Lead / Contact Person
              </label>
              <input
                type="text"
                value={contactName}
                onChange={e => setContactName(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-amber-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Direct Mobile Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-amber-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Set Access Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg p-2.5 bg-white focus:outline-amber-500"
              required
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Verify & Activate Vendor Account</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
