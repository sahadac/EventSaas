import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Company } from '../../types';
import { SendEnquiryModal } from './SendEnquiryModal';
import { Search, Star, MapPin, CheckCircle, ArrowRight, Building2, Sparkles } from 'lucide-react';

export const BrowseCompanies: React.FC = () => {
  const { companies, setActiveView } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('All');
  const [enquiringCompany, setEnquiringCompany] = useState<Company | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Extract all unique services
  const allServices = ['All', ...Array.from(new Set(companies.flatMap(c => c.services)))];

  const filteredCompanies = companies.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesService =
      selectedService === 'All' || c.services.includes(selectedService);

    return matchesSearch && matchesService;
  });

  const handleEnquirySuccess = () => {
    const compName = enquiringCompany?.name;
    setEnquiringCompany(null);
    setToastMessage(`Enquiry successfully submitted to ${compName}! You can track it in My Enquiries.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-sm flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            onClick={() => setActiveView('enquiries')}
            className="text-xs font-semibold text-emerald-700 underline hover:text-emerald-900 whitespace-nowrap ml-4"
          >
            View in My Enquiries →
          </button>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Browse Event Management Companies
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Discover verified multi-tenant event management companies, review their specialist services, and submit your event requirements.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[280px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by company, service, city..."
            className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-indigo-500"
          />
        </div>
      </div>

      {/* Service filter tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {allServices.slice(0, 7).map(srv => (
          <button
            key={srv}
            onClick={() => setSelectedService(srv)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
              selectedService === srv
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {srv}
          </button>
        ))}
      </div>

      {/* Company Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredCompanies.map(company => (
          <div
            key={company.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all flex flex-col"
          >
            {/* Banner Image */}
            <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
              <img
                src={company.bannerImage}
                alt={company.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                onError={e => {
                  // Fallback styled background
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-mono px-2 py-0.5 rounded">
                Tenant: {company.id}
              </div>
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-slate-900 px-2 py-1 rounded-md text-xs font-medium shadow-xs">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="font-semibold">{company.rating}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">{company.completedEventsCount} events</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {company.name}
                  </h3>
                </div>
                <p className="text-xs font-medium text-indigo-600 mt-0.5">
                  {company.tagline}
                </p>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                  {company.description}
                </p>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-3">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{company.location}</span>
                </div>

                {/* Services list */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Services Offered
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {company.services.map(s => (
                      <span
                        key={s}
                        className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-500 font-mono">
                  {company.contactPhone}
                </div>
                <button
                  onClick={() => setEnquiringCompany(company)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enquiry Modal */}
      {enquiringCompany && (
        <SendEnquiryModal
          company={enquiringCompany}
          onClose={() => setEnquiringCompany(null)}
          onSuccess={handleEnquirySuccess}
        />
      )}
    </div>
  );
};
