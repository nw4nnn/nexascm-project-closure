import React, { useState, useMemo } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Table, type Column } from '../components/Table';
import { Search } from '../components/Search';
import { Filter } from '../components/Filter';
import { Modal } from '../components/Modal';
import { useToast } from '../hooks/useToast';
import { useConfirm } from '../hooks/useConfirm';
import {
  Users as UsersIcon,
  UserCheck,
  ShieldAlert,
  UserPlus,
  Edit2,
  Trash2,
  UserMinus,
  RefreshCw,
  MoreVertical,
  Key
} from 'lucide-react';
import { mockUsers } from '../data/mockScmData';
import { type User } from '../types';

export const Users: React.FC = () => {
  const { showToast } = useToast();
  const confirm = useConfirm();

  // Local users state database
  const [usersList, setUsersList] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Form Fields state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<User['role']>('Operations Analyst');
  const [formDept, setFormDept] = useState('Supply Chain Management');
  const [formStatus, setFormStatus] = useState<User['status']>('Active');

  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Stats calculation
  const totalUsers = usersList.length;
  const activeUsers = usersList.filter(u => u.status === 'Active').length;
  const adminUsers = usersList.filter(u => u.role === 'Administrator').length;
  const analystUsers = usersList.filter(u => u.role.includes('Analyst') || u.role.includes('Manager')).length;

  const openAddModal = () => {
    setFormName('');
    setFormEmail('');
    setFormRole('Operations Analyst');
    setFormDept('Supply Chain Management');
    setFormStatus('Active');
    setIsAddModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormRole(user.role);
    setFormDept(user.department);
    setFormStatus(user.status);
    setIsEditModalOpen(true);
    setActiveMenuId(null);
  };

  // Add User
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) {
      showToast('Silakan lengkapi formulir pendaftaran pengguna baru.', 'warning');
      return;
    }

    const nextIdNumber = Math.max(...usersList.map(u => parseInt(u.id.split('-')[1]))) + 1;
    const newId = `USR-00${nextIdNumber}`;

    const newUser: User = {
      id: newId,
      name: formName,
      email: formEmail,
      role: formRole,
      department: formDept,
      status: formStatus,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      lastLogin: '-'
    };

    setUsersList([newUser, ...usersList]);
    setIsAddModalOpen(false);
    showToast('Pengguna baru berhasil ditambahkan.', 'success');
  };

  // Edit User
  const handleEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    const updated = usersList.map(u => {
      if (u.id === selectedUser.id) {
        return {
          ...u,
          name: formName,
          email: formEmail,
          role: formRole,
          department: formDept,
          status: formStatus
        };
      }
      return u;
    });

    setUsersList(updated);
    setIsEditModalOpen(false);
    setSelectedUser(null);
    showToast('Profil pengguna berhasil diperbarui.', 'success');
  };

  // Deactivate User
  const handleDeactivate = async (user: User) => {
    setActiveMenuId(null);
    const label = user.status === 'Active' ? 'Deactivate' : 'Reactivate';
    const isApproved = await confirm({
      title: `${label} Pengguna`,
      message: `Apakah Anda yakin ingin ${label.toLowerCase()} akun ${user.name}?`,
      confirmLabel: label,
      cancelLabel: 'Batal',
      isDanger: user.status === 'Active'
    });

    if (isApproved) {
      const updated = usersList.map(u => {
        if (u.id === user.id) {
          return {
            ...u,
            status: (user.status === 'Active' ? 'Inactive' : 'Active') as User['status']
          };
        }
        return u;
      });
      setUsersList(updated);
      showToast(`Akun pengguna berhasil di-${label.toLowerCase()}.`, 'success');
    }
  };

  // Reset Password
  const handleResetPassword = async (user: User) => {
    setActiveMenuId(null);
    const isApproved = await confirm({
      title: 'Reset Password Pengguna',
      message: `Kirimkan instruksi reset password baru ke email ${user.email}?`,
      confirmLabel: 'Kirim',
      cancelLabel: 'Batal',
      isDanger: false
    });

    if (isApproved) {
      showToast(`Instruksi reset password berhasil dikirim ke ${user.email}.`, 'success');
    }
  };

  // Delete User
  const handleDeleteUser = async (user: User) => {
    setActiveMenuId(null);
    const isApproved = await confirm({
      title: 'Hapus Pengguna',
      message: `Apakah Anda yakin ingin menghapus akun ${user.name} secara permanen?`,
      confirmLabel: 'Hapus',
      cancelLabel: 'Batal',
      isDanger: true
    });

    if (isApproved) {
      setUsersList(usersList.filter(u => u.id !== user.id));
      showToast('Pengguna berhasil dihapus dari sistem.', 'success');
    }
  };

  // Filters mapping
  const filteredUsers = useMemo(() => {
    return usersList.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesDept = deptFilter === 'all' || user.department === deptFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesDept && matchesStatus;
    });
  }, [usersList, searchQuery, roleFilter, deptFilter, statusFilter]);

  // Column definitions
  const columns: Column<User>[] = [
    {
      header: 'Employee ID',
      accessorKey: 'id',
      cell: (row) => <span className="font-mono text-xs font-semibold text-enterprise-neutralPrimary">{row.id}</span>
    },
    {
      header: 'Name',
      accessorKey: 'name',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={row.name}
            className="w-8 h-8 rounded-full border border-brand-border"
          />
          <span className="font-semibold text-enterprise-neutralPrimary">{row.name}</span>
        </div>
      )
    },
    {
      header: 'Role',
      accessorKey: 'role',
      cell: (row) => <Badge color="info" variant="light">{row.role}</Badge>
    },
    {
      header: 'Department',
      accessorKey: 'department',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary">{row.department}</span>
    },
    {
      header: 'Email',
      accessorKey: 'email',
      cell: (row) => <span className="font-mono text-xs text-enterprise-neutralSecondary">{row.email}</span>
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (row) => {
        const colors = {
          Active: 'success' as const,
          Inactive: 'danger' as const
        };
        return <Badge color={colors[row.status as 'Active']} variant="filled">{row.status}</Badge>;
      }
    },
    {
      header: 'Last Login',
      accessorKey: 'lastLogin',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary font-mono">{row.lastLogin}</span>
    },
    {
      header: 'Actions',
      accessorKey: 'id',
      className: 'w-10 text-center',
      cell: (row) => (
        <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 min-h-0 min-w-0 rounded-full"
            onClick={() => setActiveMenuId(activeMenuId === row.id ? null : row.id)}
          >
            <MoreVertical className="w-4 h-4 text-enterprise-neutralSecondary" />
          </Button>

          {activeMenuId === row.id && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setActiveMenuId(null)} />
              <div className="absolute right-0 mt-1 w-44 bg-white border border-brand-border rounded shadow-fiori-depth z-20 py-1 text-xs text-left animate-in fade-in slide-in-from-top-1 duration-100">
                <button
                  onClick={() => openEditModal(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-neutralPrimary flex items-center gap-2 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={() => handleDeactivate(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-neutralPrimary flex items-center gap-2 cursor-pointer"
                >
                  <UserMinus className="w-3.5 h-3.5 text-enterprise-warning" />
                  <span>{row.status === 'Active' ? 'Deactivate' : 'Reactivate'}</span>
                </button>
                <button
                  onClick={() => handleResetPassword(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-neutralPrimary flex items-center gap-2 cursor-pointer"
                >
                  <Key className="w-3.5 h-3.5 text-brand-classic" />
                  <span>Reset Password</span>
                </button>
                <div className="border-t border-brand-border my-1" />
                <button
                  onClick={() => handleDeleteUser(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-danger flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      )
    }
  ];

  const addModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="add-user-form" variant="primary">
        Add User
      </Button>
    </>
  );

  const editModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="edit-user-form" variant="primary">
        Save
      </Button>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Header Title */}
      <div>
        <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
          Pengaturan Pengguna Sistem (User Management)
        </h2>
        <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
          Kelola wewenang, pantau riwayat login, dan registrasi akun staff operasional PT NDL.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Staff" footer={<span>Semua Akun terdaftar</span>}>
          <div className="flex items-center gap-2">
            <UsersIcon className="w-4 h-4 text-brand-classic" />
            <span className="text-2xl font-bold text-enterprise-neutralPrimary">{totalUsers}</span>
          </div>
        </Card>
        <Card title="Active Accounts" footer={<Badge color="success">Aktif di Sistem</Badge>}>
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-enterprise-success" />
            <span className="text-2xl font-bold text-enterprise-success">{activeUsers}</span>
          </div>
        </Card>
        <Card title="Admin Roles" footer={<span>Hak Akses Penuh</span>}>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-enterprise-danger" />
            <span className="text-2xl font-bold text-enterprise-danger">{adminUsers}</span>
          </div>
        </Card>
        <Card title="Analyst Roles" footer={<span>Direksi & Manager</span>}>
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-indigo-600" />
            <span className="text-2xl font-bold text-indigo-600">{analystUsers}</span>
          </div>
        </Card>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="bg-white border border-brand-border rounded p-4 shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap items-center gap-3 flex-1 select-none">
          <Search
            placeholder="Cari nama atau email..."
            value={searchQuery}
            onChange={setSearchQuery}
            className="max-w-xs"
          />
          <Filter
            label="Role"
            options={[
              { label: 'Semua Role', value: 'all' },
              { label: 'SCM Director', value: 'SCM Director' },
              { label: 'Logistics Manager', value: 'Logistics Manager' },
              { label: 'Operations Analyst', value: 'Operations Analyst' },
              { label: 'Administrator', value: 'Administrator' },
              { label: 'Guest', value: 'Guest' }
            ]}
            selectedValue={roleFilter}
            onChange={setRoleFilter}
          />
          <Filter
            label="Department"
            options={[
              { label: 'Semua Dept', value: 'all' },
              { label: 'Supply Chain Management', value: 'Supply Chain Management' },
              { label: 'Logistics & Distribution', value: 'Logistics & Distribution' },
              { label: 'Performance Analysis', value: 'Performance Analysis' },
              { label: 'IT Support', value: 'IT Support' },
              { label: 'Internal Audit', value: 'Internal Audit' }
            ]}
            selectedValue={deptFilter}
            onChange={setDeptFilter}
          />
          <Filter
            label="Status"
            options={[
              { label: 'Semua Status', value: 'all' },
              { label: 'Active', value: 'Active' },
              { label: 'Inactive', value: 'Inactive' }
            ]}
            selectedValue={statusFilter}
            onChange={setStatusFilter}
          />
        </div>

        <div className="flex items-center gap-2 self-end md:self-center select-none">
          <Button
            variant="outline"
            size="sm"
            onClick={() => showToast('Database pengguna diperbarui dari AD.', 'info')}
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={openAddModal}
            leftIcon={<UserPlus className="w-4 h-4" />}
          >
            Add User
          </Button>
        </div>
      </div>

      {/* User Management Table */}
      <div>
        {filteredUsers.length === 0 ? (
          <div className="bg-white border border-brand-border rounded p-12 text-center shadow-sm select-none">
            <h3 className="font-bold text-enterprise-neutralPrimary">Tidak ada pengguna yang ditemukan</h3>
            <p className="text-xs text-enterprise-neutralSecondary mt-1">Coba atur ulang parameter pencarian atau filter.</p>
          </div>
        ) : (
          <Table
            columns={columns}
            data={filteredUsers}
          />
        )}
      </div>

      {/* ADD USER MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New User" footer={addModalFooter}>
        <form id="add-user-form" onSubmit={handleAddUser} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Contoh: Rian Hidayat"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="rian.h@nusantaradistribusi.co.id"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                System Role *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formRole}
                onChange={(e) => setFormRole(e.target.value as User['role'])}
              >
                <option value="SCM Director">SCM Director</option>
                <option value="Logistics Manager">Logistics Manager</option>
                <option value="Operations Analyst">Operations Analyst</option>
                <option value="Administrator">Administrator</option>
                <option value="Guest">Guest</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Department *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formDept}
                onChange={(e) => setFormDept(e.target.value)}
              >
                <option value="Supply Chain Management">Supply Chain Management</option>
                <option value="Logistics & Distribution">Logistics & Distribution</option>
                <option value="Performance Analysis">Performance Analysis</option>
                <option value="IT Support">IT Support</option>
                <option value="Internal Audit">Internal Audit</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Account Status *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as User['status'])}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>

      {/* EDIT USER MODAL */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit User Profile" footer={editModalFooter}>
        <form id="edit-user-form" onSubmit={handleEditUser} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama Lengkap"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                System Role *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formRole}
                onChange={(e) => setFormRole(e.target.value as User['role'])}
              >
                <option value="SCM Director">SCM Director</option>
                <option value="Logistics Manager">Logistics Manager</option>
                <option value="Operations Analyst">Operations Analyst</option>
                <option value="Administrator">Administrator</option>
                <option value="Guest">Guest</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Department *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formDept}
                onChange={(e) => setFormDept(e.target.value)}
              >
                <option value="Supply Chain Management">Supply Chain Management</option>
                <option value="Logistics & Distribution">Logistics & Distribution</option>
                <option value="Performance Analysis">Performance Analysis</option>
                <option value="IT Support">IT Support</option>
                <option value="Internal Audit">Internal Audit</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Account Status *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as User['status'])}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Users;
