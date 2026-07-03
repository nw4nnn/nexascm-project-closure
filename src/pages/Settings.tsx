import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useToast } from '../hooks/useToast';
import {
  Settings as SettingsIcon,
  Building,
  Lock,
  Bell,
  Palette,
  Globe,
  Database,
  Key,
  History,
  Save,
  RotateCcw,
  Info
} from 'lucide-react';

type SettingsTab =
  | 'company'
  | 'general'
  | 'security'
  | 'notifications'
  | 'appearance'
  | 'regional'
  | 'backup'
  | 'api'
  | 'audit';

export const Settings: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<SettingsTab>('company');

  // Local settings mock state
  const [companyName, setCompanyName] = useState('PT Nusantara Distribusi Logistik');
  const [companyAddr, setCompanyAddr] = useState('Jl. Gatot Subroto Kav. 38-40, Jakarta Selatan');
  const [refreshInterval, setRefreshInterval] = useState('5');
  const [language, setLanguage] = useState('Indonesian');
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [enable2FA, setEnable2FA] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySystem, setNotifySystem] = useState(true);
  const [themeColor, setThemeColor] = useState('Dynamics Blue');
  const [timezone, setTimezone] = useState('Asia/Jakarta (WIB) - GMT+7');
  const [currency, setCurrency] = useState('IDR (Rp)');
  const [apiToken, setApiToken] = useState('nexascm_live_7718ac89270dfab39d');

  // Simulated Audit logs data
  const auditLogs = [
    { time: '2026-07-03 14:20', user: 'Pratiwi Kusuma', action: 'Update status supplier PT Steel Indo', ip: '192.168.1.102' },
    { time: '2026-07-03 11:05', user: 'Adi Haryono', action: 'Tambah mitra logistik baru Samudra Logistik', ip: '192.168.1.115' },
    { time: '2026-07-02 09:30', user: 'Eko Wahyudi', action: 'Generate laporan kepatuhan Q2 PDF', ip: '192.168.2.44' },
    { time: '2026-07-01 16:45', user: 'Sarah Amelia', action: 'Edit skor KPI raw materials', ip: '192.168.1.109' }
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Pengaturan sistem NexaSCM berhasil disimpan.', 'success');
  };

  const handleReset = () => {
    setCompanyName('PT Nusantara Distribusi Logistik');
    setCompanyAddr('Jl. Gatot Subroto Kav. 38-40, Jakarta Selatan');
    setRefreshInterval('5');
    setLanguage('Indonesian');
    setSessionTimeout('30');
    setEnable2FA(true);
    setNotifyEmail(true);
    setNotifySystem(true);
    setThemeColor('Dynamics Blue');
    setTimezone('Asia/Jakarta (WIB) - GMT+7');
    setCurrency('IDR (Rp)');
    showToast('Pengaturan telah di-reset ke nilai default.', 'info');
  };

  const generateNewToken = () => {
    const randomHex = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
    setApiToken(`nexascm_live_${randomHex}`);
    showToast('API Auth Token baru berhasil dibuat.', 'success');
  };

  const triggerBackup = () => {
    showToast('Memulai kompresi database SCM...', 'info');
    setTimeout(() => {
      showToast('Cadangan basis data berhasil diunduh (NexaSCM_Backup_20260703.json).', 'success');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
          Pengaturan Aplikasi (System Settings)
        </h2>
        <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
          Atur preferensi regional, kelola API token, dan pantau riwayat audit log aktivitas sistem.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Vertical Tabs (3 Units) */}
        <div className="lg:col-span-3 bg-white border border-brand-border rounded shadow-sm divide-y divide-brand-border select-none text-xs">
          <button
            onClick={() => setActiveTab('company')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'company'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Company Profile</span>
          </button>
          <button
            onClick={() => setActiveTab('general')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'general'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
            <span>General Settings</span>
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'security'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Security & Access</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'notifications'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
          <button
            onClick={() => setActiveTab('appearance')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'appearance'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Appearance & Theme</span>
          </button>
          <button
            onClick={() => setActiveTab('regional')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'regional'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Regional Settings</span>
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'backup'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Backup & Restore</span>
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'api'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <Key className="w-4 h-4" />
            <span>API Integrations</span>
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`w-full text-left px-4 py-3 flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'audit'
                ? 'bg-brand-selected font-semibold text-brand-classic border-l-2 border-brand-classic'
                : 'text-enterprise-neutralPrimary hover:bg-enterprise-neutralLighter'
            }`}
          >
            <History className="w-4 h-4" />
            <span>System Audit Log</span>
          </button>
        </div>

        {/* Right Side: Tab Form Panel (9 Units) */}
        <div className="lg:col-span-9">
          <Card
            title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1) + ' Settings'}
            footer={
              activeTab !== 'audit' ? (
                <div className="w-full flex items-center justify-end gap-2">
                  <Button variant="secondary" size="sm" onClick={handleReset} leftIcon={<RotateCcw className="w-4 h-4" />}>
                    Reset
                  </Button>
                  <Button type="submit" form="settings-form" variant="primary" size="sm" leftIcon={<Save className="w-4 h-4" />}>
                    Save Changes
                  </Button>
                </div>
              ) : undefined
            }
          >
            <form id="settings-form" onSubmit={handleSave} className="space-y-5 text-xs">
              {/* COMPANY PROFILE */}
              {activeTab === 'company' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        Company Registered Name
                      </label>
                      <input
                        type="text"
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        Company Tax ID (NPWP)
                      </label>
                      <input
                        type="text"
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter font-mono"
                        defaultValue="01.891.222.0-021.000"
                        disabled
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                      HQ Address
                    </label>
                    <textarea
                      rows={3}
                      className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter"
                      value={companyAddr}
                      onChange={(e) => setCompanyAddr(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* GENERAL SETTINGS */}
              {activeTab === 'general' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        Dashboard Auto-Refresh Interval
                      </label>
                      <select
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer"
                        value={refreshInterval}
                        onChange={(e) => setRefreshInterval(e.target.value)}
                      >
                        <option value="1">Setiap 1 Menit</option>
                        <option value="5">Setiap 5 Menit</option>
                        <option value="15">Setiap 15 Menit</option>
                        <option value="0">Jangan Refresh Otomatis</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        System Display Language
                      </label>
                      <select
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                      >
                        <option value="Indonesian">Bahasa Indonesia</option>
                        <option value="English">English (United States)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* SECURITY & ACCESS */}
              {activeTab === 'security' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        Session Idle Timeout (Minutes)
                      </label>
                      <input
                        type="number"
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter"
                        value={sessionTimeout}
                        onChange={(e) => setSessionTimeout(e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-3 mt-5">
                      <input
                        type="checkbox"
                        id="enable-2fa-setting"
                        className="w-4 h-4 text-brand-classic border-brand-border rounded focus:ring-brand-classic cursor-pointer"
                        checked={enable2FA}
                        onChange={(e) => setEnable2FA(e.target.checked)}
                      />
                      <label htmlFor="enable-2fa-setting" className="text-enterprise-neutralPrimary font-semibold cursor-pointer">
                        Wajibkan Two-Factor Authentication (2FA) bagi semua user
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <div className="space-y-4 select-none">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="notify-email"
                      className="w-4 h-4 text-brand-classic border-brand-border rounded cursor-pointer"
                      checked={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.checked)}
                    />
                    <label htmlFor="notify-email" className="text-enterprise-neutralPrimary font-semibold cursor-pointer">
                      Kirimkan notifikasi email untuk keterlambatan shipment logistik &gt; 3 jam
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="notify-system"
                      className="w-4 h-4 text-brand-classic border-brand-border rounded cursor-pointer"
                      checked={notifySystem}
                      onChange={(e) => setNotifySystem(e.target.checked)}
                    />
                    <label htmlFor="notify-system" className="text-enterprise-neutralPrimary font-semibold cursor-pointer">
                      Tampilkan toast alert sistem jika skor performa supplier anjlok ke grade Critical
                    </label>
                  </div>
                </div>
              )}

              {/* APPEARANCE */}
              {activeTab === 'appearance' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                      Visual Design System Theme
                    </label>
                    <select
                      className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                    >
                      <option value="Dynamics Blue">Microsoft Dynamics Classic Blue (Default)</option>
                      <option value="Fiori Gold">SAP Fiori Quartz Gold</option>
                      <option value="Enterprise Slate">Premium Slate Dark Mode Theme</option>
                    </select>
                  </div>
                </div>
              )}

              {/* REGIONAL SETTINGS */}
              {activeTab === 'regional' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        System Timezone
                      </label>
                      <select
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                      >
                        <option value="Asia/Jakarta (WIB) - GMT+7">Asia/Jakarta (WIB) - GMT+7</option>
                        <option value="Asia/Singapore - GMT+8">Asia/Singapore - GMT+8</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                        Currency Format
                      </label>
                      <select
                        className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      >
                        <option value="IDR (Rp)">Rupiah Indonesia (IDR)</option>
                        <option value="USD ($)">US Dollar (USD)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* BACKUP & RESTORE */}
              {activeTab === 'backup' && (
                <div className="space-y-4">
                  <div className="p-3.5 bg-blue-50 border border-blue-100 rounded text-enterprise-neutralSecondary flex items-start gap-2 leading-relaxed">
                    <Info className="w-4 h-4 text-brand-classic mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-brand-classic block">Informasi Pencadangan</span>
                      Mencadangkan basis data SCM lokal mencakup data supplier, mitra logistik, parameter KPI, laporan tersimpan, serta konfigurasi hak akses pengguna.
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="primary" size="sm" type="button" onClick={triggerBackup} leftIcon={<Database className="w-4 h-4" />}>
                      Backup Database (.json)
                    </Button>
                    <Button variant="outline" size="sm" type="button" onClick={() => showToast('Pilih berkas backup .json untuk diunggah.', 'info')}>
                      Restore Data
                    </Button>
                  </div>
                </div>
              )}

              {/* API INTEGRATIONS */}
              {activeTab === 'api' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                      NexaSCM API Authorization Token
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        className="flex-1 font-mono text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLight select-all"
                        value={apiToken}
                      />
                      <Button variant="outline" size="sm" type="button" onClick={generateNewToken}>
                        Generate Token
                      </Button>
                    </div>
                    <span className="text-[10px] text-enterprise-neutralSecondary block mt-1.5 leading-relaxed">
                      Gunakan token otorisasi di atas untuk mengintegrasikan dashboard SCM PT NDL dengan SAP/ERP regional.
                    </span>
                  </div>
                </div>
              )}

              {/* SYSTEM AUDIT LOG */}
              {activeTab === 'audit' && (
                <div className="space-y-3">
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Log Aktivitas Petugas SCM Terakhir</span>
                  <div className="w-full overflow-x-auto border border-brand-border rounded bg-white shadow-sm">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-enterprise-neutralLighter text-enterprise-neutralSecondary font-semibold border-b border-brand-border uppercase">
                        <tr>
                          <th className="px-4 py-2.5">Waktu</th>
                          <th className="px-4 py-2.5">Pengguna</th>
                          <th className="px-4 py-2.5">Aktivitas Sistem</th>
                          <th className="px-4 py-2.5">IP Address</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border text-enterprise-neutralPrimary">
                        {auditLogs.map((log, idx) => (
                          <tr key={idx} className="hover:bg-brand-selected">
                            <td className="px-4 py-3 font-mono">{log.time}</td>
                            <td className="px-4 py-3 font-semibold">{log.user}</td>
                            <td className="px-4 py-3">{log.action}</td>
                            <td className="px-4 py-3 font-mono text-enterprise-neutralSecondary">{log.ip}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default Settings;
