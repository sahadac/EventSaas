import React from 'react';
import { useApp } from '../context/AppContext';
import { UserCheck, Building2, Wrench, Database, RotateCcw, ShieldCheck } from 'lucide-react';
import { Role } from '../types';

export const DemoControlBar: React.FC = () => {
  const {
    currentUser,
    currentRole,
    currentTenantId,
    companies,
    switchRole,
    switchTenant,
    setShowArchitectureModal,
    resetToDefaultData,
  } = useApp();

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-slate-300 px-4 py-2 text-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Role Switching for Project Evaluation */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-slate-400 font-medium flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Switch Role:</span>
          </span>
          <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60">
            <button
              onClick={() => switchRole('client')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                currentRole === 'client'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Client (Sahad)
            </button>
            <button
              onClick={() => switchRole('manager')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                currentRole === 'manager'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Event Manager
            </button>
            <button
              onClick={() => switchRole('vendor')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                currentRole === 'vendor'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Vendor (Royal Decor)
            </button>
          </div>
        </div>

        {/* Middle: Tenant Isolation Switcher (Visible especially for Manager to demonstrate multi-tenancy) */}
        {currentRole === 'manager' && (
          <div className="flex items-center gap-2">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Active Tenant:</span>
            </span>
            <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60">
              {companies.map(c => (
                <button
                  key={c.id}
                  onClick={() => switchTenant(c.id)}
                  className={`px-2 py-1 rounded-md font-medium transition-colors ${
                    currentTenantId === c.id
                      ? 'bg-slate-700 text-emerald-300 shadow-sm border border-emerald-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={`Tenant ID: ${c.id}`}
                >
                  {c.name} ({c.id})
                </button>
              ))}
            </div>
            <span className="hidden xl:inline text-[11px] text-slate-500 italic">
              (Backend data isolation enforced)
            </span>
          </div>
        )}

        {/* Right: Architecture Inspector & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowArchitectureModal(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/30 transition-colors font-medium"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Project Architecture & APIs</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Reset database to clean initial project state?')) {
                resetToDefaultData();
              }
            }}
            className="flex items-center gap-1 px-2 py-1 rounded-md text-slate-400 hover:text-rose-300 hover:bg-slate-800 transition-colors"
            title="Reset to default seed data"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
