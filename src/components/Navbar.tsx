import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Calendar, Layers } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    currentRole,
    currentCompany,
    activeView,
    setActiveView,
  } = useApp();

  const getNavLinks = () => {
    switch (currentRole) {
      case 'client':
        return [
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'companies', label: 'Browse Companies' },
          { id: 'enquiries', label: 'My Enquiries' },
          { id: 'events', label: 'My Events' },
          { id: 'profile', label: 'Profile' },
        ];
      case 'manager':
        return [
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'company-profile', label: 'Company Profile' },
          { id: 'vendors', label: 'Vendors' },
          { id: 'enquiries', label: 'Enquiries' },
          { id: 'events', label: 'Events' },
          { id: 'issues', label: 'Reported Issues' },
        ];
      case 'vendor':
        return [
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'assigned-events', label: 'Assigned Events' },
          { id: 'activation', label: 'Activate Account' },
          { id: 'profile', label: 'Profile' },
        ];
      default:
        return [];
    }
  };

  const navLinks = getNavLinks();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveView('dashboard')}
              className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                ES
              </div>
              <span>EventSaaS</span>
            </button>
            {currentRole === 'manager' && (
              <span className="hidden sm:inline-block text-xs font-medium text-slate-500 border-l border-slate-300 pl-3">
                {currentCompany.name} ({currentCompany.id})
              </span>
            )}
          </div>

          {/* Zone 2: 4-5 clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navLinks.map(link => {
              const isActive = activeView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveView(link.id)}
                  className={`whitespace-nowrap transition-colors py-1 relative ${
                    isActive
                      ? 'text-indigo-600 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action / user info */}
          <div className="flex items-center gap-3 shrink-0">
            {currentRole === 'client' && (
              <button
                onClick={() => setActiveView('companies')}
                className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm whitespace-nowrap"
              >
                + Send Enquiry
              </button>
            )}
            {currentRole === 'manager' && (
              <button
                onClick={() => setActiveView('vendors')}
                className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm whitespace-nowrap"
              >
                + Add Vendor
              </button>
            )}
            {currentRole === 'vendor' && (
              <button
                onClick={() => setActiveView('assigned-events')}
                className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-colors shadow-sm whitespace-nowrap"
              >
                Work Orders
              </button>
            )}

            {/* Profile Avatar / Role Tag */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-xs font-semibold text-slate-700">
                {currentUser.name.charAt(0)}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-medium text-slate-900 truncate max-w-[130px]">
                  {currentUser.name}
                </div>
                <div className="text-[11px] text-slate-500 capitalize">
                  {currentUser.role} {currentUser.vendorId ? `· ${currentUser.vendorId}` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="md:hidden flex overflow-x-auto py-2 gap-4 border-t border-slate-100 text-xs">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => setActiveView(link.id)}
              className={`whitespace-nowrap px-2 py-1 rounded ${
                activeView === link.id
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-slate-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
