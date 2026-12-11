import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DemoControlBar } from './components/DemoControlBar';
import { Navbar } from './components/Navbar';
import { ClientDashboard } from './components/client/ClientDashboard';
import { BrowseCompanies } from './components/client/BrowseCompanies';
import { MyEnquiries } from './components/client/MyEnquiries';
import { MyEvents } from './components/client/MyEvents';
import { ManagerDashboard } from './components/manager/ManagerDashboard';
import { ManagerEnquiries } from './components/manager/ManagerEnquiries';
import { ManagerEvents } from './components/manager/ManagerEvents';
import { ManagerVendors } from './components/manager/ManagerVendors';
import { ManagerIssues } from './components/manager/ManagerIssues';
import { CompanyProfile } from './components/manager/CompanyProfile';
import { VendorDashboard } from './components/vendor/VendorDashboard';
import { VendorAssignments } from './components/vendor/VendorAssignments';
import { VendorActivation } from './components/vendor/VendorActivation';
import { UserProfile } from './components/profile/UserProfile';
import { ArchitectureModal } from './components/inspector/ArchitectureModal';
import { Database, ShieldCheck } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { currentRole, activeView, setShowArchitectureModal, currentTenantId } = useApp();

  const renderActiveView = () => {
    if (currentRole === 'client') {
      switch (activeView) {
        case 'companies':
          return <BrowseCompanies />;
        case 'enquiries':
          return <MyEnquiries />;
        case 'events':
          return <MyEvents />;
        case 'profile':
          return <UserProfile />;
        case 'dashboard':
        default:
          return <ClientDashboard />;
      }
    }

    if (currentRole === 'manager') {
      switch (activeView) {
        case 'company-profile':
          return <CompanyProfile />;
        case 'vendors':
          return <ManagerVendors />;
        case 'enquiries':
          return <ManagerEnquiries />;
        case 'events':
          return <ManagerEvents />;
        case 'issues':
          return <ManagerIssues />;
        case 'profile':
          return <UserProfile />;
        case 'dashboard':
        default:
          return <ManagerDashboard />;
      }
    }

    if (currentRole === 'vendor') {
      switch (activeView) {
        case 'assigned-events':
          return <VendorAssignments />;
        case 'activation':
          return <VendorActivation />;
        case 'profile':
          return <UserProfile />;
        case 'dashboard':
        default:
          return <VendorDashboard />;
      }
    }

    return <ClientDashboard />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Presentation Control Bar */}
      <DemoControlBar />

      {/* Top Navigation */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveView()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">EventSaaS</span>
            <span>·</span>
            <span>Multi-Company Event Management & Vendor Coordination System</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-slate-400">Final Year Project</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowArchitectureModal(true)}
              className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Inspect Architecture & APIs</span>
            </button>
            <span>·</span>
            <span className="text-slate-400 font-mono">
              Tenant: {currentTenantId}
            </span>
          </div>
        </div>
      </footer>

      {/* Project Architecture & API Inspector Modal */}
      <ArchitectureModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
