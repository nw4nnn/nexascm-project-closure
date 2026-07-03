import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Truck,
  Users,
  BarChart3,
  FileSpreadsheet,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Supplier & Mitra', path: '/suppliers', icon: Users },
    { label: 'Mitra Logistik', path: '/logistics', icon: Truck },
    { label: 'KPI Monitoring', path: '/kpi', icon: TrendingUp },
    { label: 'Laporan SCM', path: '/reports', icon: FileSpreadsheet },
    { label: 'Manajemen User', path: '/users', icon: BarChart3 },
    { label: 'Pengaturan', path: '/settings', icon: Settings },
    { label: 'Profil Saya', path: '/profile', icon: User },
  ];

  return (
    <aside
      className={`bg-slate-900 text-white min-h-screen flex flex-col transition-all duration-300 relative border-r border-slate-800 ${
        isCollapsed ? 'w-16' : 'w-64'
      } ${className}`}
    >
      {/* Brand Title / Logo Area */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
        {!isCollapsed && (
          <div className="flex items-center gap-2.5">
            <div className="bg-brand-classic p-1.5 rounded flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-wide text-white">NexaSCM</span>
              <span className="text-[9px] text-slate-400 font-semibold uppercase leading-none">PT NDL Regional</span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="mx-auto bg-brand-classic p-1.5 rounded flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      {/* Collapse Trigger (Desktop Only) */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="hidden md:flex absolute top-14 -right-3 bg-brand-classic border border-slate-800 p-1 rounded-full text-white hover:bg-brand-hover shadow-md cursor-pointer transition-colors z-10"
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {menuItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-3 py-2.5 rounded text-sm font-medium transition-all group select-none ${
                isActive
                  ? 'bg-brand-classic text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* System Footer info */}
      <div className="p-3 border-t border-slate-800 text-center">
        {!isCollapsed ? (
          <div className="text-[10px] text-slate-500 font-medium">
            <span>NexaSCM v1.0.0</span>
          </div>
        ) : (
          <span className="text-[9px] text-slate-600">v1.0</span>
        )}
      </div>
    </aside>
  );
};
