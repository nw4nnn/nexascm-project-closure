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
  Truck,
  CheckCircle,
  Clock,
  TrendingUp,
  Activity,
  Plus,
  FileDown,
  RefreshCw,
  Eye,
  Edit2,
  Trash2,
  FileText,
  MoreVertical
} from 'lucide-react';
import { mockLogisticsPartners } from '../data/mockScmData';
import { type LogisticsPartner } from '../types';

export const Logistics: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const confirm = useConfirm();

  // Local state SCM partner database
  const [partnersList, setPartnersList] = useState<LogisticsPartner[]>(mockLogisticsPartners);
  const [loading, setLoading] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<LogisticsPartner | null>(null);

  // Form Fields state
  const [formName, setFormName] = useState('');
  const [formRegion, setFormRegion] = useState('');
  const [formServiceType, setFormServiceType] = useState<LogisticsPartner['serviceType']>('Land Transport');
  const [formCoverageArea, setFormCoverageArea] = useState('');
  const [formFleetSize, setFormFleetSize] = useState(10);
  const [formContactPerson, setFormContactPerson] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formContractStart, setFormContractStart] = useState('');
  const [formContractEnd, setFormContractEnd] = useState('');
  const [formStatus, setFormStatus] = useState<LogisticsPartner['status']>('Active');

  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Refresh spinner sequence
  const handleRefresh = () => {
    setLoading(true);
    showToast('Menghubungkan ke server satelit logistik...', 'info');
    setTimeout(() => {
      setLoading(false);
      showToast('Data mitra logistik berhasil diperbarui.', 'success');
    }, 1000);
  };

  const handleExportExcel = () => {
    showToast('Daftar mitra logistik berhasil diekspor ke Excel (NexaSCM_Logistics_Export.xlsx).', 'success');
  };

  const openAddModal = () => {
    setFormName('');
    setFormRegion('Jawa & Banten');
    setFormServiceType('Land Transport');
    setFormCoverageArea('');
    setFormFleetSize(10);
    setFormContactPerson('');
    setFormPhone('');
    setFormEmail('');
    setFormContractStart('');
    setFormContractEnd('');
    setFormStatus('Active');
    setIsAddModalOpen(true);
  };

  const openEditModal = (partner: LogisticsPartner) => {
    setSelectedPartner(partner);
    setFormName(partner.name);
    setFormRegion(partner.region);
    setFormServiceType(partner.serviceType || 'Land Transport');
    setFormCoverageArea(partner.coverageArea || '');
    setFormFleetSize(partner.vehicleCount);
    setFormContactPerson(partner.contactPerson || '');
    setFormPhone(partner.phone || '');
    setFormEmail(partner.email || '');
    setFormContractStart(partner.contractStart || '');
    setFormContractEnd(partner.contractEnd || '');
    setFormStatus(partner.status);
    setIsEditModalOpen(true);
    setActiveMenuId(null);
  };

  // Add Partner
  const handleAddPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formCoverageArea || !formContactPerson || !formPhone || !formEmail) {
      showToast('Silakan lengkapi formulir pendaftaran mitra logistik.', 'warning');
      return;
    }

    const nextIdNumber = Math.max(...partnersList.map(p => parseInt(p.id.split('-')[1]))) + 1;
    const newId = `LOG-00${nextIdNumber}`;
    const code = `${formName.split(' ').map(w => w[0]).join('').toUpperCase() || 'LOG'}-${formServiceType?.split(' ')[0].toUpperCase()}`;

    const newPartner: LogisticsPartner = {
      id: newId,
      name: formName,
      code,
      vehicleCount: formFleetSize,
      activeRoutes: Math.floor(formFleetSize * 0.4),
      status: formStatus,
      onTimeLogisticsRate: 95.0,
      incidentRate: 0.1,
      loadCapacityUtilization: 85.0,
      region: formRegion,
      serviceType: formServiceType,
      coverageArea: formCoverageArea,
      leadTimeDays: formServiceType === 'Air Cargo' ? 1.0 : formServiceType === 'Sea Freight' ? 4.5 : 2.0,
      performanceScore: 92,
      contactPerson: formContactPerson,
      phone: formPhone,
      email: formEmail,
      contractStart: formContractStart,
      contractEnd: formContractEnd
    };

    setPartnersList([newPartner, ...partnersList]);
    setIsAddModalOpen(false);
    showToast('Mitra logistik berhasil ditambahkan.', 'success');
  };

  // Edit Partner
  const handleEditPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartner) return;

    const updated = partnersList.map(p => {
      if (p.id === selectedPartner.id) {
        return {
          ...p,
          name: formName,
          region: formRegion,
          serviceType: formServiceType,
          coverageArea: formCoverageArea,
          vehicleCount: formFleetSize,
          contactPerson: formContactPerson,
          phone: formPhone,
          email: formEmail,
          contractStart: formContractStart,
          contractEnd: formContractEnd,
          status: formStatus
        };
      }
      return p;
    });

    setPartnersList(updated);
    setIsEditModalOpen(false);
    setSelectedPartner(null);
    showToast('Mitra logistik berhasil diperbarui.', 'success');
  };

  // Delete Partner
  const handleDeletePartner = async (partner: LogisticsPartner) => {
    setActiveMenuId(null);
    const isApproved = await confirm({
      title: 'Hapus Mitra Logistik',
      message: 'Apakah Anda yakin ingin menghapus mitra logistik ini?',
      confirmLabel: 'Hapus',
      cancelLabel: 'Batal',
      isDanger: true
    });

    if (isApproved) {
      setPartnersList(partnersList.filter(p => p.id !== partner.id));
      showToast('Mitra logistik berhasil dihapus.', 'success');
    }
  };

  // Generate Report
  const handleGenerateReport = (partner: LogisticsPartner) => {
    setActiveMenuId(null);
    showToast(`Sukses membuat laporan untuk mitra logistik ${partner.name}.`, 'success');
  };

  // Filter criteria mapping
  const filteredPartners = useMemo(() => {
    return partnersList.filter(partner => {
      const matchesSearch =
        partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        partner.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        partner.code.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRegion = regionFilter === 'all' || partner.region === regionFilter;
      const matchesService = serviceFilter === 'all' || partner.serviceType === serviceFilter;
      const matchesStatus = statusFilter === 'all' || partner.status === statusFilter;

      return matchesSearch && matchesRegion && matchesService && matchesStatus;
    });
  }, [partnersList, searchQuery, regionFilter, serviceFilter, statusFilter]);

  const paginatedPartners = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
    return filteredPartners.slice(startIdx, startIdx + pageSize);
  }, [filteredPartners, currentPage, pageSize]);

  // Column details
  const columns: Column<LogisticsPartner>[] = [
    {
      header: 'Partner ID',
      accessorKey: 'id',
      cell: (row) => <span className="font-mono text-xs font-semibold text-enterprise-neutralPrimary">{row.id}</span>
    },
    {
      header: 'Company',
      accessorKey: 'name',
      cell: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-enterprise-neutralPrimary">{row.name}</span>
          <span className="text-[10px] text-enterprise-neutralSecondary">{row.code}</span>
        </div>
      )
    },
    {
      header: 'Region',
      accessorKey: 'region',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary">{row.region}</span>
    },
    {
      header: 'Service Type',
      accessorKey: 'serviceType',
      cell: (row) => <Badge color="info" variant="light">{row.serviceType}</Badge>
    },
    {
      header: 'Coverage',
      accessorKey: 'coverageArea',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary truncate max-w-[140px] block">{row.coverageArea}</span>
    },
    {
      header: 'Fleet Size',
      accessorKey: 'vehicleCount',
      cell: (row) => <span className="font-semibold text-enterprise-neutralPrimary font-mono">{row.vehicleCount} Unit</span>
    },
    {
      header: 'On-Time Delivery',
      accessorKey: 'onTimeLogisticsRate',
      cell: (row) => <span className="font-semibold text-enterprise-neutralPrimary">{row.onTimeLogisticsRate}%</span>
    },
    {
      header: 'Lead Time',
      accessorKey: 'leadTimeDays',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary font-mono">{row.leadTimeDays} Hari</span>
    },
    {
      header: 'Performance Score',
      accessorKey: 'performanceScore',
      cell: (row) => {
        const score = row.performanceScore || 90;
        let color: 'success' | 'info' | 'warning' | 'danger' = 'info';
        let label = 'Good';

        if (score >= 95) {
          color = 'success';
          label = 'Excellent';
        } else if (score >= 90) {
          color = 'info';
          label = 'Good';
        } else if (score >= 80) {
          color = 'warning';
          label = 'Warning';
        } else {
          color = 'danger';
          label = 'Critical';
        }

        return <Badge color={color}>{label} ({score})</Badge>;
      }
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (row) => {
        const colors = {
          Active: 'success' as const,
          'Under Review': 'warning' as const,
          Inactive: 'danger' as const
        };
        return <Badge color={colors[row.status as 'Active']} variant="filled">{row.status}</Badge>;
      }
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
            className="p-1 min-h-0 min-w-0 rounded-full"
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
                    navigate(`/logistics/${row.id}`);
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
                  onClick={() => handleDeletePartner(row)}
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

  const addModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="add-partner-form" variant="primary">
        Save
      </Button>
    </>
  );

  const editModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="edit-partner-form" variant="primary">
        Save
      </Button>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
          Mitra Logistik Regional
        </h2>
        <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
          Pantau utilitas armada, evaluasi ketepatan rute, dan kelola kontrak ekspedisi logistik.
        </p>
      </div>

      {/* SCM Logistics summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {loading ? (
          Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="bg-white border border-brand-border p-4 rounded shadow-sm animate-pulse space-y-2">
              <div className="w-6 h-6 bg-enterprise-neutralLight rounded-full" />
              <div className="h-5 bg-enterprise-neutralLight rounded w-1/3" />
              <div className="h-3 bg-enterprise-neutralLight rounded w-1/2" />
            </div>
          ))
        ) : (
          <>
            <Card title="Mitra Logistik" footer={<span>Total Terdaftar</span>}>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-brand-classic" />
                <span className="text-2xl font-bold text-enterprise-neutralPrimary">32</span>
              </div>
            </Card>
            <Card title="Armada Aktif" footer={<Badge color="success">30 Mitra Aktif</Badge>}>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-enterprise-success" />
                <span className="text-2xl font-bold text-enterprise-success">30</span>
              </div>
            </Card>
            <Card title="Waktu Kirim" footer={<Badge color="success">-0.2 Hari</Badge>}>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-enterprise-success" />
                <span className="text-2xl font-bold text-enterprise-neutralPrimary">1.8</span>
                <span className="text-xs text-enterprise-neutralSecondary">Hari</span>
              </div>
            </Card>
            <Card title="On-Time Delivery" footer={<Badge color="warning">Target 96.0%</Badge>}>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-enterprise-warning" />
                <span className="text-2xl font-bold text-enterprise-warning">94.9%</span>
              </div>
            </Card>
            <Card title="Utilitas Armada" footer={<span>Kapasitas Muat</span>}>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <span className="text-2xl font-bold text-blue-600">85%</span>
              </div>
            </Card>
            <Card title="Skor Kinerja" footer={<Badge color="success">Grade Good</Badge>}>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-enterprise-success" />
                <span className="text-2xl font-bold text-enterprise-success">92.4</span>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* Toolbar filter */}
      <div className="bg-white border border-brand-border rounded p-4 shadow-sm space-y-4">
        {loading ? (
          <div className="animate-pulse flex flex-col md:flex-row gap-4 justify-between">
            <div className="h-10 bg-enterprise-neutralLight rounded w-full md:max-w-xs" />
            <div className="flex gap-2">
              <div className="h-10 bg-enterprise-neutralLight rounded w-20" />
              <div className="h-10 bg-enterprise-neutralLight rounded w-20" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <Search
                placeholder="Cari kurir atau ID..."
                value={searchQuery}
                onChange={setSearchQuery}
                className="max-w-xs"
              />
              <Filter
                label="Wilayah"
                options={[
                  { label: 'Semua Wilayah', value: 'all' },
                  { label: 'Jawa & Banten', value: 'Jawa & Banten' },
                  { label: 'Luar Pulau Jawa', value: 'Luar Pulau Jawa' },
                  { label: 'Seluruh Indonesia', value: 'Seluruh Indonesia' }
                ]}
                selectedValue={regionFilter}
                onChange={setRegionFilter}
              />
              <Filter
                label="Layanan"
                options={[
                  { label: 'Semua Layanan', value: 'all' },
                  { label: 'Land Transport', value: 'Land Transport' },
                  { label: 'Sea Freight', value: 'Sea Freight' },
                  { label: 'Air Cargo', value: 'Air Cargo' },
                  { label: 'Express Delivery', value: 'Express Delivery' }
                ]}
                selectedValue={serviceFilter}
                onChange={setServiceFilter}
              />
              <Filter
                label="Status"
                options={[
                  { label: 'Semua Status', value: 'all' },
                  { label: 'Active', value: 'Active' },
                  { label: 'Under Review', value: 'Under Review' },
                  { label: 'Inactive', value: 'Inactive' }
                ]}
                selectedValue={statusFilter}
                onChange={setStatusFilter}
              />
            </div>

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
                Add Partner
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Logistics Partners Grid Table */}
      <div>
        {loading ? (
          <div className="bg-white border border-brand-border rounded shadow-sm overflow-hidden animate-pulse">
            <div className="h-12 bg-enterprise-neutralLighter border-b border-brand-border" />
            <div className="divide-y divide-brand-border">
              {Array.from({ length: 4 }).map((_, rIdx) => (
                <div key={rIdx} className="p-6 flex items-center justify-between">
                  <div className="h-4 bg-enterprise-neutralLight rounded w-1/4" />
                  <div className="h-4 bg-enterprise-neutralLight rounded w-1/6" />
                </div>
              ))}
            </div>
          </div>
        ) : filteredPartners.length === 0 ? (
          <div className="bg-white border border-brand-border rounded-lg p-16 text-center shadow-sm select-none">
            <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
              <svg className="w-20 h-20 text-enterprise-neutralTertiary stroke-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.09-1.47c-.043-.69-.607-1.226-1.298-1.226H16.5m-9-6h9.75M16.5 7.5V3m0 0L13.5 6m3-3L19.5 6" />
              </svg>
              <h3 className="text-base font-bold text-enterprise-neutralPrimary mt-4">
                Tidak ada mitra logistik yang ditemukan.
              </h3>
              <p className="text-xs text-enterprise-neutralSecondary mt-1">
                Atur ulang parameter filter wilayah atau jenis armada untuk melihat daftar kurir logistik regional.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Table
              columns={columns}
              data={paginatedPartners}
              onRowClick={(row) => navigate(`/logistics/${row.id}`)}
            />
            <Pagination
              currentPage={currentPage}
              totalItems={filteredPartners.length}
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

      {/* ADD LOGISTICS MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Logistics Partner" footer={addModalFooter}>
        <form id="add-partner-form" onSubmit={handleAddPartner} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Company Name *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Contoh: PT Cargo Express"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Region *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formRegion}
                onChange={(e) => setFormRegion(e.target.value)}
              >
                <option value="Jawa & Banten">Jawa & Banten</option>
                <option value="Luar Pulau Jawa">Luar Pulau Jawa</option>
                <option value="Seluruh Indonesia">Seluruh Indonesia</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Service Type *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formServiceType}
                onChange={(e) => setFormServiceType(e.target.value as LogisticsPartner['serviceType'])}
              >
                <option value="Land Transport">Land Transport</option>
                <option value="Sea Freight">Sea Freight</option>
                <option value="Air Cargo">Air Cargo</option>
                <option value="Express Delivery">Express Delivery</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Fleet Size (Unit) *
              </label>
              <input
                type="number"
                required
                min={1}
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                value={formFleetSize}
                onChange={(e) => setFormFleetSize(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Contact Person *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama penanggung jawab"
                value={formContactPerson}
                onChange={(e) => setFormContactPerson(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Phone Number *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nomor kontak"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="contact@logistics.co.id"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Status *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as LogisticsPartner['status'])}
              >
                <option value="Active">Active</option>
                <option value="Under Review">Under Review</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Contract Start
              </label>
              <input
                type="date"
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractStart}
                onChange={(e) => setFormContractStart(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Contract End
              </label>
              <input
                type="date"
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractEnd}
                onChange={(e) => setFormContractEnd(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
              Coverage Area (Wilayah Jangkauan) *
            </label>
            <textarea
              required
              rows={2}
              className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
              placeholder="Rincian kota/wilayah jangkauan distribusi"
              value={formCoverageArea}
              onChange={(e) => setFormCoverageArea(e.target.value)}
            />
          </div>
        </form>
      </Modal>

      {/* EDIT LOGISTICS MODAL */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Logistics Partner" footer={editModalFooter}>
        <form id="edit-partner-form" onSubmit={handleEditPartner} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Company Name *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama Perusahaan"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Region *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formRegion}
                onChange={(e) => setFormRegion(e.target.value)}
              >
                <option value="Jawa & Banten">Jawa & Banten</option>
                <option value="Luar Pulau Jawa">Luar Pulau Jawa</option>
                <option value="Seluruh Indonesia">Seluruh Indonesia</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Service Type *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formServiceType}
                onChange={(e) => setFormServiceType(e.target.value as LogisticsPartner['serviceType'])}
              >
                <option value="Land Transport">Land Transport</option>
                <option value="Sea Freight">Sea Freight</option>
                <option value="Air Cargo">Air Cargo</option>
                <option value="Express Delivery">Express Delivery</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Fleet Size (Unit) *
              </label>
              <input
                type="number"
                required
                min={1}
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                value={formFleetSize}
                onChange={(e) => setFormFleetSize(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Contact Person *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Nama kontak"
                value={formContactPerson}
                onChange={(e) => setFormContactPerson(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Phone Number *
              </label>
              <input
                type="text"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="Telepon"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
                placeholder="email@company.co.id"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Status *
              </label>
              <select
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as LogisticsPartner['status'])}
              >
                <option value="Active">Active</option>
                <option value="Under Review">Under Review</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Contract Start
              </label>
              <input
                type="date"
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractStart}
                onChange={(e) => setFormContractStart(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
                Contract End
              </label>
              <input
                type="date"
                className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
                value={formContractEnd}
                onChange={(e) => setFormContractEnd(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1">
              Coverage Area *
            </label>
            <textarea
              required
              rows={2}
              className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
              value={formCoverageArea}
              onChange={(e) => setFormCoverageArea(e.target.value)}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Logistics;
