import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { Toast } from '../components/Toast';
import { ConfirmationDialog } from '../components/ConfirmationDialog';

export const DashboardLayout: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;

  // Dynamically map pathnames to breadcrumbs and titles
  let pageTitle = 'Executive Dashboard';
  let breadcrumbs = [{ label: 'Dashboard', path: '/dashboard' }];

  if (pathname === '/suppliers') {
    pageTitle = 'Monitoring Kinerja Supplier';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Supplier & Mitra', path: '/suppliers' }
    ];
  } else if (pathname.startsWith('/supplier-detail')) {
    pageTitle = 'Detail Kinerja Supplier';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Supplier & Mitra', path: '/suppliers' },
      { label: 'Detail Supplier', path: pathname }
    ];
  } else if (pathname === '/logistics') {
    pageTitle = 'Monitoring Mitra Logistik';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Mitra Logistik', path: '/logistics' }
    ];
  } else if (pathname.startsWith('/logistics/')) {
    pageTitle = 'Detail Mitra Logistik';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Mitra Logistik', path: '/logistics' },
      { label: 'Detail Mitra', path: pathname }
    ];
  } else if (pathname === '/kpi') {
    pageTitle = 'KPI Monitoring';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'KPI Monitoring', path: '/kpi' }
    ];
  } else if (pathname === '/reports') {
    pageTitle = 'Laporan SCM';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Laporan SCM', path: '/reports' }
    ];
  } else if (pathname === '/users') {
    pageTitle = 'Manajemen User';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Manajemen User', path: '/users' }
    ];
  } else if (pathname === '/settings') {
    pageTitle = 'Pengaturan';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Pengaturan', path: '/settings' }
    ];
  } else if (pathname === '/profile') {
    pageTitle = 'Profil Saya';
    breadcrumbs = [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Profil Saya', path: '/profile' }
    ];
  }

  return (
    <div className="flex w-full min-h-screen bg-enterprise-neutralLighter">
      {/* Collapsible Left Navigation Sidebar */}
      <Sidebar />

      {/* Right Core Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar with Breadcrumbs / Actions / Avatar */}
        <Topbar breadcrumbs={breadcrumbs} title={pageTitle} />

        {/* Scrollable Workspace Container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Global Overlays */}
      <Toast />
      <ConfirmationDialog />
    </div>
  );
};
export default DashboardLayout;
