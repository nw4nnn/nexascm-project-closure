import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, User as UserIcon, Settings, ShieldAlert } from 'lucide-react';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { currentUser } from '../data/mockScmData';

interface TopbarProps {
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
}

export const Topbar: React.FC<TopbarProps> = ({ breadcrumbs = [], title }) => {
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const handleLogout = () => {
    // Basic logout logic to login page
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-brand-border h-16 px-6 flex items-center justify-between select-none relative z-20">
      {/* Page Context Area */}
      <div className="flex flex-col">
        {breadcrumbs.length > 0 ? (
          <Breadcrumb items={breadcrumbs} />
        ) : (
          title && <h1 className="text-lg font-bold text-enterprise-neutralPrimary m-0">{title}</h1>
        )}
      </div>

      {/* Global Search Input */}
      <div className="hidden lg:flex items-center flex-1 max-w-xs mx-6">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Cari supplier, rute, dokumen..."
            className="w-full text-xs px-3 py-1.5 pl-8 border border-brand-border rounded focus:outline-none focus:border-brand-classic bg-enterprise-neutralLighter"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const q = (e.target as HTMLInputElement).value;
                if (q) {
                  alert(`Pencarian Global SCM: Mengindeks data untuk "${q}"`);
                }
              }
            }}
          />
          <svg className="w-3.5 h-3.5 text-enterprise-neutralSecondary absolute left-2.5 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Quick Action Area */}
      <div className="flex items-center gap-4">
        {/* Alerts Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-2 hover:bg-enterprise-neutralLight rounded-full text-enterprise-neutralSecondary hover:text-enterprise-neutralPrimary relative cursor-pointer transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 bg-enterprise-warning w-2 h-2 rounded-full border border-white" />
          </button>

          {isNotificationsOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setIsNotificationsOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-80 bg-white border border-brand-border rounded shadow-fiori-depth z-30 p-2 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-3 py-2 border-b border-brand-border font-semibold text-xs text-enterprise-neutralSecondary uppercase tracking-wider">
                  Pemberitahuan SCM (Region)
                </div>
                <div className="divide-y divide-brand-border max-h-60 overflow-y-auto">
                  <div className="p-3 hover:bg-brand-selected flex items-start gap-2.5 cursor-pointer">
                    <ShieldAlert className="w-4 h-4 text-enterprise-danger mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-enterprise-neutralPrimary">Keterlambatan Pengiriman CV TMB-MDN</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary mt-0.5">CV Tani Maju Bersama berada di status Suspended.</span>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-brand-selected flex items-start gap-2.5 cursor-pointer">
                    <ShieldAlert className="w-4 h-4 text-enterprise-warning mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-enterprise-neutralPrimary">Lead Time Melebihi Target (KPI-006)</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary mt-0.5">Waktu bongkar muat meningkat ke 145 menit.</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-brand-border" />

        {/* User Account Trigger Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2.5 p-1.5 hover:bg-enterprise-neutralLight rounded cursor-pointer transition-colors"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover border border-brand-border"
            />
            <div className="hidden md:flex flex-col text-left leading-tight">
              <span className="text-xs font-semibold text-enterprise-neutralPrimary">{currentUser.name}</span>
              <span className="text-[10px] text-enterprise-neutralSecondary">{currentUser.role}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-enterprise-neutralSecondary" />
          </button>

          {isUserMenuOpen && (
            <>
              <div className="fixed inset-0 z-20" onClick={() => setIsUserMenuOpen(false)} />
              <div className="absolute right-0 mt-2 w-48 bg-white border border-brand-border rounded shadow-fiori-depth z-30 py-1 animate-in fade-in slide-in-from-top-2 duration-150">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-enterprise-neutralPrimary hover:bg-brand-selected"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <UserIcon className="w-4 h-4 text-enterprise-neutralSecondary" />
                  <span>Profil Saya</span>
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-enterprise-neutralPrimary hover:bg-brand-selected"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <Settings className="w-4 h-4 text-enterprise-neutralSecondary" />
                  <span>Pengaturan</span>
                </Link>
                <div className="border-t border-brand-border my-1" />
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-enterprise-danger hover:bg-red-50 text-left cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-enterprise-danger" />
                  <span>Keluar</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
