import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Table, type Column } from '../components/Table';
import { Search } from '../components/Search';
import { Filter } from '../components/Filter';
import { Pagination } from '../components/Pagination';
import { Modal } from '../components/Modal';
import { useToast } from '../hooks/useToast';
import { useConfirm } from '../hooks/useConfirm';
import {
  Users,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Plus,
  FileDown,
  RefreshCw,
  Eye,
  Edit2,
  Trash2,
  FileText,
  TrendingUp,
  TrendingDown,
  MoreVertical
} from 'lucide-react';
import { mockSuppliers } from '../data/mockScmData';
import { type Supplier } from '../types';

export const Suppliers: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const confirm = useConfirm();

  // Local State Database for Suppliers
  const [suppliersList, setSuppliersList] = useState<Supplier[]>(mockSuppliers);
  const [loading, setLoading] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [gradeFilter, setGradeFilter] = useState('all');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  // Form Fields State
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<Supplier['category']>('Raw Materials');
  const [formRegion, setFormRegion] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formContactPerson, setFormContactPerson] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formContractStart, setFormContractStart] = useState('');
  const [formContractEnd, setFormContractEnd] = useState('');

  // Row actions context menu state
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Refresh trigger (reloads data and shows skeleton loading)
  const handleRefresh = () => {
    setLoading(true);
    showToast('Memperbarui data supplier dari regional database...', 'info');
    setTimeout(() => {
      setLoading(false);
      showToast('Data supplier berhasil diperbarui.', 'success');
    }, 1000);
  };

  const handleExportExcel = () => {
    showToast('Daftar supplier berhasil diekspor ke Excel (NexaSCM_Suppliers_Export.xlsx).', 'success');
  };

  // Open modals with prefilled values
  const openAddModal = () => {
    setFormName('');
    setFormCategory('Raw Materials');
    setFormRegion('');
    setFormAddress('');
    setFormContactPerson('');
    setFormPhone('');
    setFormEmail('');
    setFormContractStart('');
    setFormContractEnd('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setFormName(supplier.name);
    setFormCategory(supplier.category);
    setFormRegion(supplier.region);
    setFormAddress(supplier.address);
    setFormContactPerson(supplier.contactName);
    setFormPhone(supplier.phone);
    setFormEmail(supplier.email);
    setFormContractStart(supplier.contractStart || '');
    setFormContractEnd(supplier.contractEnd || '');
    setIsEditModalOpen(true);
    setActiveMenuId(null);
  };

  // Create Supplier Handler
  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formRegion || !formContactPerson || !formPhone || !formEmail) {
      showToast('Silakan lengkapi formulir pendaftaran supplier.', 'warning');
      return;
    }

    const nextIdNumber = Math.max(...suppliersList.map(s => parseInt(s.id.split('-')[1]))) + 1;
    const newId = `SUP-00${nextIdNumber}`;
    const codePrefix = formName.split(' ').map(w => w[0]).join('').toUpperCase();
    const newCode = `${codePrefix}-${formRegion.split(' ').map(w => w[0]).join('').toUpperCase() || 'REG'}`;

    const newSupplier: Supplier = {
      id: newId,
      name: formName,
      code: newCode,
      category: formCategory,
      region: formRegion,
      address: formAddress,
      contactName: formContactPerson,
      phone: formPhone,
      email: formEmail,
      status: 'Active',
      rating: 4.0,
      onTimeDeliveryRate: 95.0,
      qualityScore: 95.0,
      complianceRate: 95.0,
      riskScore: 'Low',
      performanceGrade: 'Good',
      lastEvaluation: new Date().toISOString().split('T')[0],
      contractStart: formContractStart,
      contractEnd: formContractEnd
    };

    setSuppliersList([newSupplier, ...suppliersList]);
    setIsAddModalOpen(false);
    showToast('Supplier berhasil ditambahkan.', 'success');
  };

  // Update Supplier Handler
  const handleEditSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSupplier) return;

    const updatedList = suppliersList.map(s => {
      if (s.id === selectedSupplier.id) {
        return {
          ...s,
          name: formName,
          category: formCategory,
          region: formRegion,
          address: formAddress,
          contactName: formContactPerson,
          phone: formPhone,
          email: formEmail,
          contractStart: formContractStart,
          contractEnd: formContractEnd
        };
      }
      return s;
    });

    setSuppliersList(updatedList);
    setIsEditModalOpen(false);
    setSelectedSupplier(null);
    showToast('Supplier berhasil diperbarui.', 'success');
  };

  // Delete Supplier Handler
  const handleDeleteSupplier = async (supplier: Supplier) => {
    setActiveMenuId(null);
    const isApproved = await confirm({
      title: 'Hapus Supplier',
      message: 'Apakah Anda yakin ingin menghapus supplier ini?',
      confirmLabel: 'Hapus',
      cancelLabel: 'Batal',
      isDanger: true
    });

    if (isApproved) {
      setSuppliersList(suppliersList.filter(s => s.id !== supplier.id));
      showToast('Supplier berhasil dihapus.', 'success');
    }
  };

  // Generate Report Handler
  const handleGenerateReport = (supplier: Supplier) => {
    setActiveMenuId(null);
    showToast(`Sukses membuat laporan untuk supplier ${supplier.name}.`, 'success');
  };

  // Filtered lists
  const filteredSuppliers = useMemo(() => {
    return suppliersList.filter(sup => {
      const matchesSearch =
        sup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sup.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sup.code.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || sup.category === categoryFilter;
      const matchesRegion = regionFilter === 'all' || sup.region.toLowerCase().includes(regionFilter.toLowerCase());
      const matchesStatus = statusFilter === 'all' || sup.status === statusFilter;
      const matchesGrade = gradeFilter === 'all' || sup.performanceGrade === gradeFilter;

      return matchesSearch && matchesCategory && matchesRegion && matchesStatus && matchesGrade;
    });
  }, [suppliersList, searchQuery, categoryFilter, regionFilter, statusFilter, gradeFilter]);

  // Paginated list
  const paginatedSuppliers = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
    return filteredSuppliers.slice(startIdx, startIdx + pageSize);
  }, [filteredSuppliers, currentPage, pageSize]);

  // Calculate active stats
  const totalSuppliersCount = 128;
  const activeSuppliersCount = 120;
  const underReviewCount = 6;
  const criticalCount = 2;

  // SCM Category Options
  const categories = [
    { label: 'Semua Kategori', value: 'all' },
    { label: 'Raw Materials', value: 'Raw Materials' },
    { label: 'Packaging', value: 'Packaging' },
    { label: 'Logistics Services', value: 'Logistics Services' },
    { label: 'Component Parts', value: 'Component Parts' }
  ];

  // Region filter options
  const regions = [
    { label: 'Semua Wilayah', value: 'all' },
    { label: 'DKI Jakarta', value: 'Jakarta' },
    { label: 'Jawa Barat', value: 'Barat' },
    { label: 'Jawa Tengah', value: 'Tengah' },
    { label: 'Jawa Timur', value: 'Timur' },
    { label: 'Sumatera', value: 'Sumatera' }
  ];

  // Status options
  const statuses = [
    { label: 'Semua Status', value: 'all' },
    { label: 'Active', value: 'Active' },
    { label: 'Under Review', value: 'Under Review' },
    { label: 'Suspended', value: 'Suspended' }
  ];

  // Grade options
  const grades = [
    { label: 'Semua Nilai Kinerja', value: 'all' },
    { label: 'Excellent', value: 'Excellent' },
    { label: 'Good', value: 'Good' },
    { label: 'Warning', value: 'Warning' },
    { label: 'Critical', value: 'Critical' }
  ];

  // Table columns mapping
  const columns: Column<Supplier>[] = [
    {
      header: 'Supplier ID',
      accessorKey: 'id',
      cell: (row) => <span className="font-mono text-xs font-semibold text-enterprise-neutralPrimary">{row.id}</span>
    },
    {
      header: 'Supplier Name',
      accessorKey: 'name',
      cell: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-enterprise-neutralPrimary">{row.name}</span>
          <span className="text-[10px] text-enterprise-neutralSecondary">{row.code}</span>
        </div>
      )
    },
    {
      header: 'Category',
      accessorKey: 'category',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary">{row.category}</span>
    },
    {
      header: 'Region',
      accessorKey: 'region',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary truncate max-w-[150px] block">{row.region}</span>
    },
    {
      header: 'Contact Person',
      accessorKey: 'contactName',
      cell: (row) => (
        <div className="flex flex-col text-xs">
          <span className="font-medium text-enterprise-neutralPrimary">{row.contactName}</span>
          <span className="text-[10px] text-enterprise-neutralSecondary">{row.email}</span>
        </div>
      )
    },
    {
      header: 'Phone',
      accessorKey: 'phone',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary font-mono">{row.phone}</span>
    },
    {
      header: 'Quality Score',
      accessorKey: 'qualityScore',
      cell: (row) => <span className="font-semibold text-enterprise-neutralPrimary">{row.qualityScore}%</span>
    },
    {
      header: 'On-Time Delivery',
      accessorKey: 'onTimeDeliveryRate',
      cell: (row) => (
        <span className={`font-semibold ${row.onTimeDeliveryRate >= 95 ? 'text-enterprise-success' : 'text-enterprise-warning'}`}>
          {row.onTimeDeliveryRate}%
        </span>
      )
    },
    {
      header: 'Performance Grade',
      accessorKey: 'performanceGrade',
      cell: (row) => {
        const gradeColors = {
          Excellent: 'success' as const,
          Good: 'info' as const,
          Warning: 'warning' as const,
          Critical: 'danger' as const
        };
        return <Badge color={gradeColors[row.performanceGrade || 'Good']}>{row.performanceGrade}</Badge>;
      }
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (row) => {
        const colors = {
          Active: 'success' as const,
          'Under Review': 'warning' as const,
          Suspended: 'danger' as const
        };
        return <Badge color={colors[row.status]} variant="filled">{row.status}</Badge>;
      }
    },
    {
      header: 'Last Evaluation',
      accessorKey: 'lastEvaluation',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary font-mono">{row.lastEvaluation}</span>
    },
    {
      header: 'Actions',
      accessorKey: 'id',
      className: 'w-10 text-center',
      cell: (row) => (
        <div className="relative inline-block text-left">
          <Button
            variant="ghost"
            size="sm"
            className="p-1 min-w-0 min-h-0 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setActiveMenuId(activeMenuId === row.id ? null : row.id);
            }}
          >
            <MoreVertical className="w-4 h-4 text-enterprise-neutralSecondary" />
          </Button>

          {activeMenuId === row.id && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setActiveMenuId(null)} />
              <div className="absolute right-0 mt-1 w-44 bg-white border border-brand-border rounded shadow-fiori-depth z-20 py-1 text-xs text-left animate-in fade-in slide-in-from-top-1 duration-100">
                <button
                  onClick={() => {
                    setActiveMenuId(null);
                    navigate(`/supplier-detail/${row.id}`);
                  }}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-neutralPrimary flex items-center gap-2 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>
                <button
                  onClick={() => openEditModal(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-neutralPrimary flex items-center gap-2 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeleteSupplier(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-enterprise-danger flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
                <div className="border-t border-brand-border my-1" />
                <button
                  onClick={() => handleGenerateReport(row)}
                  className="w-full px-4 py-2 hover:bg-brand-selected text-brand-classic flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Generate Report</span>
                </button>
              </div>
            </>
          )}
        </div>
      )
    }
  ];

  // Modals form elements footer
  const addModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="add-supplier-form" variant="primary">
        Save
      </Button>
    </>
  );

  const editModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="edit-supplier-form" variant="primary">
        Save
      </Button>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div>
        <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
          Supplier Management
        </h2>
        <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
          Kelola data supplier, pantau performa, dan evaluasi kualitas supplier.
        </p>
      </div>

      {/* Summary KPI Cards Grid (loading skeleton responsive) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="bg-white border border-brand-border p-5 rounded shadow-sm animate-pulse space-y-3">
              <div className="w-8 h-8 bg-enterprise-neutralLight rounded-full" />
              <div className="h-6 bg-enterprise-neutralLight rounded w-1/2" />
              <div className="h-4 bg-enterprise-neutralLight rounded w-3/4" />
            </div>
          ))
        ) : (
          <>
            <Card
              title="Total Supplier"
              footer={
                <div className="flex items-center gap-1 text-[10px] text-enterprise-success">
                  <TrendingUp className="w-3 h-3" />
                  <span>+4 bulan ini</span>
                </div>
              }
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 text-brand-classic rounded-full">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-3xl font-extrabold text-enterprise-neutralPrimary">
                  {totalSuppliersCount}
                </span>
              </div>
            </Card>

            <Card
              title="Supplier Aktif"
              footer={
                <div className="flex items-center gap-1 text-[10px] text-enterprise-success">
                  <TrendingUp className="w-3 h-3" />
                  <span>93.7% Keaktifan</span>
                </div>
              }
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 text-enterprise-success rounded-full">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <span className="text-3xl font-extrabold text-enterprise-success">
                  {activeSuppliersCount}
                </span>
              </div>
            </Card>

            <Card
              title="Under Review"
              footer={
                <div className="flex items-center gap-1 text-[10px] text-enterprise-warning">
                  <TrendingDown className="w-3 h-3" />
                  <span>4.6% dari total</span>
                </div>
              }
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-50 text-enterprise-warning rounded-full">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <span className="text-3xl font-extrabold text-enterprise-warning">
                  {underReviewCount}
                </span>
              </div>
            </Card>

            <Card
              title="Critical Supplier"
              footer={
                <div className="flex items-center gap-1 text-[10px] text-enterprise-danger">
                  <TrendingUp className="w-3 h-3" />
                  <span>Memerlukan mitigasi</span>
                </div>
              }
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-50 text-enterprise-danger rounded-full">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <span className="text-3xl font-extrabold text-enterprise-danger">
                  {criticalCount}
                </span>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* Modern Toolbar */}
      <div className="bg-white border border-brand-border rounded p-4 shadow-sm space-y-4">
        {loading ? (
          <div className="animate-pulse flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="h-10 bg-enterprise-neutralLight rounded w-full md:max-w-md" />
            <div className="flex gap-2">
              <div className="h-10 bg-enterprise-neutralLight rounded w-24" />
              <div className="h-10 bg-enterprise-neutralLight rounded w-24" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between">
            {/* Left: Search input & Filters */}
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <Search
                placeholder="Cari supplier..."
                value={searchQuery}
                onChange={setSearchQuery}
                className="max-w-xs"
              />
              <Filter
                options={categories}
                selectedValue={categoryFilter}
                onChange={setCategoryFilter}
              />
              <Filter
                options={regions}
                selectedValue={regionFilter}
                onChange={setRegionFilter}
              />
              <Filter
                options={statuses}
                selectedValue={statusFilter}
                onChange={setStatusFilter}
              />
              <Filter
                options={grades}
                selectedValue={gradeFilter}
                onChange={setGradeFilter}
              />
            </div>

            {/* Right: Actions Buttons */}
            <div className="flex flex-wrap items-center gap-2 select-none self-end xl:self-center">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportExcel}
                leftIcon={<FileDown className="w-4 h-4" />}
              >
                Export Excel
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                leftIcon={<RefreshCw className="w-4 h-4" />}
              >
                Refresh
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={openAddModal}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Add Supplier
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Suppliers Table Panel */}
      <div>
        {loading ? (
          // Skeletons Table view
          <div className="bg-white border border-brand-border rounded shadow-sm overflow-hidden">
            <div className="h-12 bg-enterprise-neutralLighter border-b border-brand-border animate-pulse" />
            <div className="divide-y divide-brand-border">
              {Array.from({ length: 5 }).map((_, rIdx) => (
                <div key={rIdx} className="p-6 flex items-center justify-between animate-pulse">
                  <div className="h-4 bg-enterprise-neutralLight rounded w-1/4" />
                  <div className="h-4 bg-enterprise-neutralLight rounded w-1/6" />
                  <div className="h-4 bg-enterprise-neutralLight rounded w-12" />
                </div>
              ))}
            </div>
          </div>
        ) : filteredSuppliers.length === 0 ? (
          // Empty State illustration matching specs
          <div className="bg-white border border-brand-border rounded-lg p-16 text-center shadow-sm select-none">
            <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
              <svg className="w-20 h-20 text-enterprise-neutralTertiary stroke-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
              </svg>
              <h3 className="text-base font-bold text-enterprise-neutralPrimary mt-4">
                Tidak ada supplier yang ditemukan.
              </h3>
              <p className="text-xs text-enterprise-neutralSecondary mt-1 leading-relaxed">
                Sesuaikan kata kunci pencarian Anda atau atur ulang opsi filter regional untuk menemukan daftar supplier.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                  setRegionFilter('all');
                  setStatusFilter('all');
                  setGradeFilter('all');
                }}
              >
                Reset Filter
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Table
              columns={columns}
              data={paginatedSuppliers}
              onRowClick={(row) => navigate(`/supplier-detail/${row.id}`)}
            />
            {/* Pagination Controls */}
            <Pagination
              currentPage={currentPage}
              totalItems={filteredSuppliers.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={(sz) => {
                setPageSize(sz);
                setCurrentPage(1);
              }}
            />
          </div>
        )}
      </div>

      {/* ADD SUPPLIER MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Supplier" footer={addModalFooter}>
        <form id="add-supplier-form" onSubmit={handleAddSupplier} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Supplier Name *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Contoh: PT Sinar Abadi"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Category *
              </label>
              <select
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value as Supplier['category'])}
              >
                <option value="Raw Materials">Raw Materials</option>
                <option value="Packaging">Packaging</option>
                <option value="Logistics Services">Logistics Services</option>
                <option value="Component Parts">Component Parts</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Region *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Contoh: DKI Jakarta"
                value={formRegion}
                onChange={(e) => setFormRegion(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Contact Person *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama kontak utama"
                value={formContactPerson}
                onChange={(e) => setFormContactPerson(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Phone Number *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="+62-xx-xxx-xxxx"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="supplier@company.co.id"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Contract Start
              </label>
              <input
                type="date"
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractStart}
                onChange={(e) => setFormContractStart(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Contract End
              </label>
              <input
                type="date"
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractEnd}
                onChange={(e) => setFormContractEnd(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
              Address
            </label>
            <textarea
              rows={2}
              className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
              placeholder="Alamat legalitas operasional supplier"
              value={formAddress}
              onChange={(e) => setFormAddress(e.target.value)}
            />
          </div>
        </form>
      </Modal>

      {/* EDIT SUPPLIER MODAL */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Supplier" footer={editModalFooter}>
        <form id="edit-supplier-form" onSubmit={handleEditSupplier} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Supplier Name *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama Supplier"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Category *
              </label>
              <select
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value as Supplier['category'])}
              >
                <option value="Raw Materials">Raw Materials</option>
                <option value="Packaging">Packaging</option>
                <option value="Logistics Services">Logistics Services</option>
                <option value="Component Parts">Component Parts</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Region *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Wilayah regional"
                value={formRegion}
                onChange={(e) => setFormRegion(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Contact Person *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama kontak"
                value={formContactPerson}
                onChange={(e) => setFormContactPerson(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Phone Number *
              </label>
              <input
                type="text"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="+62-xx-xxx-xxxx"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="email@company.co.id"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Contract Start
              </label>
              <input
                type="date"
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractStart}
                onChange={(e) => setFormContractStart(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
                Contract End
              </label>
              <input
                type="date"
                className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractEnd}
                onChange={(e) => setFormContractEnd(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1">
              Address
            </label>
            <textarea
              rows={2}
              className="w-full text-sm px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
              placeholder="Alamat legalitas"
              value={formAddress}
              onChange={(e) => setFormAddress(e.target.value)}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Suppliers;
