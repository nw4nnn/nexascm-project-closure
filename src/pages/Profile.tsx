import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { useToast } from '../hooks/useToast';
import {
  Mail,
  Phone,
  Briefcase,
  Key,
  Shield,
  Bell,
  Save,
  Camera,
  Activity
} from 'lucide-react';
import { currentUser } from '../data/mockScmData';

export const Profile: React.FC = () => {
  const { showToast } = useToast();

  // Personal info local state
  const [profileName, setProfileName] = useState(currentUser.name);
  const profileEmail = currentUser.email;
  const [profilePhone, setProfilePhone] = useState('+62-21-300-8812');
  const profileTitle = currentUser.role;
  const profileDept = currentUser.department;

  // Security local state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [enable2FA, setEnable2FA] = useState(true);

  // Notifications preferences local state
  const [prefEmail, setPrefEmail] = useState(true);
  const [prefSms, setPrefSms] = useState(false);
  const [prefWeb, setPrefWeb] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Informasi personal profil berhasil diperbarui.', 'success');
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast('Silakan lengkapi semua kolom kata sandi.', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Konfirmasi kata sandi baru tidak cocok.', 'error');
      return;
    }
    showToast('Kata sandi berhasil diperbarui.', 'success');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleUploadPhoto = () => {
    showToast('Simulasi unggah foto: berkas gambar profil berhasil dipilih.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
          Profil Akun (User Profile)
        </h2>
        <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
          Perbarui detil kontak person, amankan password akun, dan atur metode verifikasi 2FA Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Avatar & Login Logs (4 Units) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Avatar Card */}
          <Card title="My SCM Avatar" subtitle="Foto profil & informasi departemen">
            <div className="flex flex-col items-center justify-center py-6 text-center select-none">
              <div className="relative group">
                <img
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
                  alt="Profile"
                  className="w-24 h-24 rounded-full border-2 border-brand-classic object-cover shadow-sm"
                />
                <button
                  type="button"
                  onClick={handleUploadPhoto}
                  className="absolute bottom-0 right-0 p-1.5 bg-brand-classic text-white rounded-full hover:bg-blue-700 shadow transition-colors cursor-pointer"
                  title="Ganti Foto"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
              <h3 className="text-sm font-bold text-enterprise-neutralPrimary mt-3">
                {profileName}
              </h3>
              <span className="text-[10px] text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mt-0.5">
                {profileTitle}
              </span>
              <Badge color="info" className="mt-2" variant="light">
                {profileDept}
              </Badge>
            </div>
          </Card>

          {/* Login Activity Logs */}
          <Card title="Recent Login Activity" subtitle="Riwayat masuk akun terverifikasi">
            <div className="space-y-3.5 relative pl-4 border-l border-brand-border text-xs -my-1">
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-enterprise-success w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">Hari ini, 08:32</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Berhasil Login - Web Dashboard</span>
                <span className="text-[10px] text-enterprise-neutralSecondary">IP Address: 192.168.1.102 (WIB)</span>
              </div>
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-enterprise-success w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">Kemarin, 09:12</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Berhasil Login - Web Dashboard</span>
                <span className="text-[10px] text-enterprise-neutralSecondary">IP Address: 192.168.1.102 (WIB)</span>
              </div>
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-enterprise-success w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">01 Juli 2026, 14:05</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Berhasil Login - Aplikasi SCM Mobile</span>
                <span className="text-[10px] text-enterprise-neutralSecondary">IP Address: 10.0.8.21</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Profile Edits & Security Form (8 Units) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Personal Information Form */}
          <Card
            title="Personal Information"
            subtitle="Detil kontak petugas di PT Nusantara Distribusi Logistik"
            footer={
              <div className="w-full flex justify-end">
                <Button type="submit" form="profile-form" variant="primary" size="sm" leftIcon={<Save className="w-4 h-4" />}>
                  Save Changes
                </Button>
              </div>
            }
          >
            <form id="profile-form" onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Nama Lengkap
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Alamat Email Korporat
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      className="w-full text-xs px-3 py-2 pl-8 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLight font-mono"
                      value={profileEmail}
                      disabled
                    />
                    <Mail className="w-4 h-4 text-enterprise-neutralSecondary absolute left-2.5 top-2" />
                  </div>
                </div>
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Nomor Telepon
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      className="w-full text-xs px-3 py-2 pl-8 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter font-mono"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                    />
                    <Phone className="w-4 h-4 text-enterprise-neutralSecondary absolute left-2.5 top-2" />
                  </div>
                </div>
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Jabatan Operasional
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      className="w-full text-xs px-3 py-2 pl-8 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLight"
                      value={profileTitle}
                      disabled
                    />
                    <Briefcase className="w-4 h-4 text-enterprise-neutralSecondary absolute left-2.5 top-2" />
                  </div>
                </div>
              </div>
            </form>
          </Card>

          {/* Change Password Form */}
          <Card
            title="Change Password"
            subtitle="Amankan akun Anda secara berkala"
            footer={
              <div className="w-full flex justify-end">
                <Button type="submit" form="password-form" variant="primary" size="sm" leftIcon={<Key className="w-4 h-4" />}>
                  Update Password
                </Button>
              </div>
            }
          >
            <form id="password-form" onSubmit={handleUpdatePassword} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Kata Sandi Lama *
                  </label>
                  <input
                    type="password"
                    required
                    className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter"
                    placeholder="••••••••"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Kata Sandi Baru *
                  </label>
                  <input
                    type="password"
                    required
                    className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter"
                    placeholder="Min. 8 karakter"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                    Konfirmasi Baru *
                  </label>
                  <input
                    type="password"
                    required
                    className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter"
                    placeholder="Ulangi kata sandi baru"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </form>
          </Card>

          {/* Two Factor Authentication & Preferences */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 2FA Card */}
            <Card title="Two-Factor Authentication (2FA)" subtitle="Metode verifikasi tambahan masuk sistem">
              <div className="space-y-4 text-xs select-none">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-brand-classic" />
                    <span className="font-semibold text-enterprise-neutralPrimary">Status Keamanan 2FA</span>
                  </div>
                  <Badge color={enable2FA ? 'success' : 'warning'}>
                    {enable2FA ? 'Aktif (Recommended)' : 'Nonaktif'}
                  </Badge>
                </div>
                <div className="flex items-start gap-2.5 mt-3">
                  <input
                    type="checkbox"
                    id="toggle-2fa"
                    className="w-4 h-4 text-brand-classic border-brand-border rounded mt-0.5 cursor-pointer"
                    checked={enable2FA}
                    onChange={(e) => setEnable2FA(e.target.checked)}
                  />
                  <label htmlFor="toggle-2fa" className="text-enterprise-neutralSecondary leading-relaxed cursor-pointer">
                    Aktifkan autentikasi tambahan menggunakan aplikasi Microsoft Authenticator saat login NexaSCM.
                  </label>
                </div>
              </div>
            </Card>

            {/* Notification Preferences */}
            <Card title="Notification Preferences" subtitle="Media saluran notifikasi peringatan">
              <div className="space-y-3.5 text-xs select-none">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="pref-email"
                    className="w-4 h-4 text-brand-classic border-brand-border rounded cursor-pointer"
                    checked={prefEmail}
                    onChange={(e) => setPrefEmail(e.target.checked)}
                  />
                  <label htmlFor="pref-email" className="text-enterprise-neutralPrimary font-semibold flex items-center gap-1.5 cursor-pointer">
                    <Bell className="w-3.5 h-3.5" />
                    <span>Notifikasi Email (SLA & Incident)</span>
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="pref-sms"
                    className="w-4 h-4 text-brand-classic border-brand-border rounded cursor-pointer"
                    checked={prefSms}
                    onChange={(e) => setPrefSms(e.target.checked)}
                  />
                  <label htmlFor="pref-sms" className="text-enterprise-neutralPrimary font-semibold flex items-center gap-1.5 cursor-pointer">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Notifikasi SMS / Telegram</span>
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="pref-web"
                    className="w-4 h-4 text-brand-classic border-brand-border rounded cursor-pointer"
                    checked={prefWeb}
                    onChange={(e) => setPrefWeb(e.target.checked)}
                  />
                  <label htmlFor="pref-web" className="text-enterprise-neutralPrimary font-semibold flex items-center gap-1.5 cursor-pointer">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Toast Alert di Browser Web</span>
                  </label>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
