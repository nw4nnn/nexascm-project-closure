import React, { useState, useMemo } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Table, type Column } from '../components/Table';
import { Filter } from '../components/Filter';
import { Modal } from '../components/Modal';
import { useToast } from '../hooks/useToast';
import { useConfirm } from '../hooks/useConfirm';
import {
  FileSpreadsheet,
  FileText,
  Plus,
  Eye,
  Trash2,
  Download,
  Calendar,
  Sparkles,
  Printer,
  Copy
} from 'lucide-react';
import { mockReports } from '../data/mockScmData';
import { type SCMReport } from '../types';

export const Reports: React.FC = () => {
  const { showToast } = useToast();
  const confirm = useConfirm();

  // Local reports state database
  const [reportsList, setReportsList] = useState<SCMReport[]>(mockReports);
  const [activePreviewReport, setActivePreviewReport] = useState<SCMReport>(mockReports[0]);

  // Filters State
  const [periodFilter, setPeriodFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<SCMReport['type']>('Performance');

  const handleExport = (format: 'PDF' | 'Excel' | 'CSV') => {
    showToast(`Sukses mengekspor daftar laporan SCM ke format ${format}.`, 'success');
  };

  const handleDuplicate = (report: SCMReport) => {
    const duplicated: SCMReport = {
      ...report,
      id: `${report.id}-CLONE`,
      title: `${report.title} (Salinan)`,
      dateCreated: new Date().toISOString().split('T')[0]
    };
    setReportsList([duplicated, ...reportsList]);
    showToast(`Laporan "${report.title}" berhasil diduplikasi.`, 'success');
  };

  const handleDownload = (report: SCMReport) => {
    showToast(`Mengunduh dokumen: ${report.title}`, 'success');
  };

  const handleDelete = async (report: SCMReport) => {
    const isApproved = await confirm({
      title: 'Hapus Laporan SCM',
      message: 'Apakah Anda yakin ingin menghapus arsip laporan ini secara permanen?',
      confirmLabel: 'Hapus',
      cancelLabel: 'Batal',
      isDanger: true
    });

    if (isApproved) {
      const updated = reportsList.filter(r => r.id !== report.id);
      setReportsList(updated);
      showToast('Arsip laporan berhasil dihapus.', 'success');

      // If active preview is deleted, default to the first remaining report
      if (activePreviewReport.id === report.id) {
        if (updated.length > 0) {
          setActivePreviewReport(updated[0]);
        }
      }
    }
  };

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle) {
      showToast('Silakan masukkan judul laporan SCM.', 'warning');
      return;
    }

    const newReport: SCMReport = {
      id: `REP-2026-00${reportsList.length + 1}`,
      title: formTitle,
      type: formType,
      creator: 'Pratiwi Kusuma',
      dateCreated: new Date().toISOString().split('T')[0],
      status: 'Published',
      downloadUrl: '#'
    };

    setReportsList([newReport, ...reportsList]);
    setActivePreviewReport(newReport);
    setIsCreateModalOpen(false);
    showToast('Laporan SCM berhasil diterbitkan.', 'success');
  };

  // Filtered reports mapping
  const filteredReports = useMemo(() => {
    return reportsList.filter(rep => {
      const matchesPeriod = periodFilter === 'all' || rep.dateCreated.includes(periodFilter);
      const matchesType = typeFilter === 'all' || rep.type === typeFilter;
      return matchesPeriod && matchesType;
    });
  }, [reportsList, periodFilter, typeFilter]);

  // Table columns definition
  const columns: Column<SCMReport>[] = [
    {
      header: 'Nama Laporan',
      accessorKey: 'title',
      cell: (row) => (
        <div className="flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-brand-classic flex-shrink-0" />
          <span className="font-semibold text-enterprise-neutralPrimary truncate max-w-[240px]">{row.title}</span>
        </div>
      )
    },
    {
      header: 'Tipe',
      accessorKey: 'type',
      cell: (row) => {
        const colors = {
          Performance: 'info' as const,
          Quality: 'success' as const,
          Financial: 'warning' as const,
          Incident: 'danger' as const
        };
        return <Badge color={colors[row.type]}>{row.type}</Badge>;
      }
    },
    {
      header: 'Dibuat Pada',
      accessorKey: 'dateCreated',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary font-mono">{row.dateCreated}</span>
    },
    {
      header: 'Creator',
      accessorKey: 'creator',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary">{row.creator}</span>
    },
    {
      header: 'Actions',
      accessorKey: 'id',
      className: 'w-24 text-center',
      cell: (row) => (
        <div className="flex items-center gap-1.5 justify-center" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 min-h-0 min-w-0"
            title="Preview"
            onClick={() => setActivePreviewReport(row)}
          >
            <Eye className="w-3.5 h-3.5 text-brand-classic" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 min-h-0 min-w-0"
            title="Download"
            onClick={() => handleDownload(row)}
          >
            <Download className="w-3.5 h-3.5 text-enterprise-success" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 min-h-0 min-w-0"
            title="Duplikat"
            onClick={() => handleDuplicate(row)}
          >
            <Copy className="w-3.5 h-3.5 text-blue-600" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 min-h-0 min-w-0"
            title="Hapus"
            onClick={() => handleDelete(row)}
          >
            <Trash2 className="w-3.5 h-3.5 text-enterprise-danger" />
          </Button>
        </div>
      )
    }
  ];

  // Simulated scores depending on selected report type
  const previewScores = useMemo(() => {
    const title = activePreviewReport?.title?.toLowerCase() || '';
    if (title.includes('mitra') || title.includes('logistik')) {
      return { perf: 94.9, qual: 98.2, cost: 92.5, del: 93.0 };
    }
    if (title.includes('kepatuhan') || title.includes('audit')) {
      return { perf: 91.0, qual: 99.4, cost: 89.0, del: 94.6 };
    }
    if (title.includes('biaya') || title.includes('financial')) {
      return { perf: 88.5, qual: 95.0, cost: 97.2, del: 91.8 };
    }
    return { perf: 93.6, qual: 98.4, cost: 91.4, del: 93.2 };
  }, [activePreviewReport]);

  const previewModalFooter = (
    <>
      <Button variant="secondary" onClick={() => setIsCreateModalOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="create-report-form" variant="primary">
        Generate
      </Button>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Top action row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 select-none">
        <div>
          <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
            Pusat Laporan & Evaluasi Kinerja (Scorecard Center)
          </h2>
          <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
            Analisis data, buat laporan periodik, dan evaluasi kepatuhan rute logistik.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('PDF')}
            leftIcon={<FileText className="w-4 h-4" />}
          >
            Export PDF
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('Excel')}
            leftIcon={<FileSpreadsheet className="w-4 h-4" />}
          >
            Export Excel
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('CSV')}
            leftIcon={<FileSpreadsheet className="w-4 h-4" />}
          >
            Export CSV
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsCreateModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Generate Report
          </Button>
        </div>
      </div>

      {/* Main Split Layout: Table vs Preview Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Table & Filters */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-brand-border rounded p-4 shadow-sm flex flex-wrap gap-4 items-center">
            <Filter
              label="Periode"
              options={[
                { label: 'Semua Periode', value: 'all' },
                { label: 'Juli 2026', value: '2026-07' },
                { label: 'Juni 2026', value: '2026-06' }
              ]}
              selectedValue={periodFilter}
              onChange={setPeriodFilter}
            />
            <Filter
              label="Tipe Laporan"
              options={[
                { label: 'Semua Tipe', value: 'all' },
                { label: 'Performance', value: 'Performance' },
                { label: 'Quality', value: 'Quality' },
                { label: 'Financial', value: 'Financial' }
              ]}
              selectedValue={typeFilter}
              onChange={setTypeFilter}
            />
          </div>

          <div className="space-y-3">
            <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold px-1">
              Arsip Laporan SCM Terdaftar
            </span>
            <Table
              columns={columns}
              data={filteredReports}
              onRowClick={(row) => setActivePreviewReport(row)}
            />
          </div>
        </div>

        {/* Right Side: Detailed Preview Panel Card */}
        <div className="lg:col-span-5">
          {activePreviewReport ? (
            <Card
              title={activePreviewReport.title}
              subtitle={`ID: ${activePreviewReport.id} | Dibuat: ${activePreviewReport.dateCreated} oleh ${activePreviewReport.creator}`}
              footer={
                <div className="w-full flex items-center justify-between">
                  <span className="text-[10px] text-enterprise-neutralTertiary">
                    NexaSCM Scorecard Engine v1.0
                  </span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="p-1 min-w-0" onClick={() => handleDownload(activePreviewReport)}>
                      <Download className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="primary" size="sm" className="py-1 text-xs" onClick={() => showToast('Mempersiapkan dokumen cetak...', 'info')}>
                      <Printer className="w-3.5 h-3.5 mr-1" /> Cetak
                    </Button>
                  </div>
                </div>
              }
            >
              <div className="space-y-6 text-xs select-none">
                {/* Executive Summary Paragraph based on report type */}
                <div className="bg-enterprise-neutralLighter border border-brand-border rounded p-3 leading-relaxed">
                  <div className="flex items-center gap-1.5 text-brand-classic font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Executive Summary</span>
                  </div>
                  <p className="text-enterprise-neutralSecondary">
                    Laporan ini merepresentasikan metrik evaluasi komprehensif bagi operasi regional PT Nusantara Distribusi Logistik. Analisis difokuskan pada tingkat kepatuhan kontrak, rasio waktu tempuh, dan efisiensi kargo. Rata-rata pencapaian kualitas berada pada skor memuaskan {previewScores.qual}%, meskipun rute distribusi darat Jawa masih mengalami hambatan musiman yang mempengaruhi delivery rate.
                  </p>
                </div>

                {/* Score Indicators: SVG Dials/Gauges */}
                <div className="space-y-3">
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Indikator Mutu & Pencapaian (%)</span>
                  <div className="grid grid-cols-4 gap-2 text-center font-bold">
                    <div className="space-y-1">
                      <div className="flex items-center justify-center relative">
                        <svg className="w-14 h-14" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#edebe9" strokeWidth="2.5" />
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#0078d4" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset={100 - previewScores.perf} />
                        </svg>
                        <span className="absolute text-[9px] text-enterprise-neutralPrimary">{previewScores.perf}%</span>
                      </div>
                      <span className="block text-[9px] text-enterprise-neutralSecondary">Performance</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-center relative">
                        <svg className="w-14 h-14" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#edebe9" strokeWidth="2.5" />
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#107c41" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset={100 - previewScores.qual} />
                        </svg>
                        <span className="absolute text-[9px] text-enterprise-neutralPrimary">{previewScores.qual}%</span>
                      </div>
                      <span className="block text-[9px] text-enterprise-neutralSecondary">Quality</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-center relative">
                        <svg className="w-14 h-14" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#edebe9" strokeWidth="2.5" />
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#8a2be2" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset={100 - previewScores.cost} />
                        </svg>
                        <span className="absolute text-[9px] text-enterprise-neutralPrimary">{previewScores.cost}%</span>
                      </div>
                      <span className="block text-[9px] text-enterprise-neutralSecondary">Cost Index</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-center relative">
                        <svg className="w-14 h-14" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#edebe9" strokeWidth="2.5" />
                          <circle cx="18" cy="18" r="15.91" fill="none" stroke="#d83b01" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset={100 - previewScores.del} />
                        </svg>
                        <span className="absolute text-[9px] text-enterprise-neutralPrimary">{previewScores.del}%</span>
                      </div>
                      <span className="block text-[9px] text-enterprise-neutralSecondary">Delivery</span>
                    </div>
                  </div>
                </div>

                {/* Additional detailed evaluation stats */}
                <div className="border-t border-brand-border pt-4 grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Tingkat Kepatuhan (SLA)</span>
                    <span className="text-sm font-bold text-enterprise-success mt-0.5 block">98.5% (Sesuai Target)</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Faktor Risiko Distribusi</span>
                    <span className="text-sm font-bold text-brand-classic mt-0.5 block">Low Risk</span>
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <div className="bg-enterprise-neutralLight border border-brand-border rounded p-8 text-center text-enterprise-neutralSecondary text-xs">
              Pilih laporan dari daftar di samping untuk melihat pratinjau analisis dan ringkasan eksekutif.
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section: Templates & scheduled reports */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Saved Report Templates" subtitle="Templat cetak yang sering digunakan">
          <div className="space-y-2 text-xs select-none">
            <div className="p-2.5 bg-enterprise-neutralLighter border border-brand-border rounded flex items-center justify-between hover:border-brand-classic transition-colors cursor-pointer">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                <span className="font-medium text-enterprise-neutralPrimary">Monthly SCM Audit Template</span>
              </div>
              <Badge color="info">XLSX</Badge>
            </div>
            <div className="p-2.5 bg-enterprise-neutralLighter border border-brand-border rounded flex items-center justify-between hover:border-brand-classic transition-colors cursor-pointer">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-classic" />
                <span className="font-medium text-enterprise-neutralPrimary">Quarterly Logistics Performance Scorecard</span>
              </div>
              <Badge color="info">PDF</Badge>
            </div>
          </div>
        </Card>

        <Card title="Scheduled Automated Reports" subtitle="Automasi laporan berkala sistem PT NDL">
          <div className="space-y-2 text-xs select-none">
            <div className="p-2.5 bg-enterprise-neutralLighter border border-brand-border rounded flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-classic" />
                <span className="font-medium text-enterprise-neutralPrimary">Supplier Compliance Audit - Setiap Tanggal 1</span>
              </div>
              <Badge color="success">Aktif</Badge>
            </div>
            <div className="p-2.5 bg-enterprise-neutralLighter border border-brand-border rounded flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-classic" />
                <span className="font-medium text-enterprise-neutralPrimary">Fleet Utilization Metrics - Mingguan (Senin)</span>
              </div>
              <Badge color="success">Aktif</Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* GENERATE REPORT PARAMETERS MODAL */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Generate New SCM Report" footer={previewModalFooter}>
        <form id="create-report-form" onSubmit={handleCreateReport} className="space-y-4 text-xs">
          <div>
            <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1.5">
              Report Title *
            </label>
            <input
              type="text"
              required
              className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter"
              placeholder="Contoh: Evaluasi Kinerja Triwulan III"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1.5">
              Report Type *
            </label>
            <select
              className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic bg-enterprise-neutralLighter cursor-pointer"
              value={formType}
              onChange={(e) => setFormType(e.target.value as SCMReport['type'])}
            >
              <option value="Performance">Performance Report</option>
              <option value="Quality">Quality Control Audit</option>
              <option value="Financial">Financial Cost Analysis</option>
              <option value="Incident">Operational Incidents</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1.5">
                Target Region
              </label>
              <select className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer">
                <option value="all">Semua Wilayah</option>
                <option value="jawa">DKI Jakarta & Jawa Barat</option>
                <option value="jawatimur">Jawa Timur & Bali</option>
              </select>
            </div>
            <div>
              <label className="block text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mb-1.5">
                Reporting Period
              </label>
              <select className="w-full text-xs px-3 py-2 border border-brand-border rounded focus:outline-none bg-enterprise-neutralLighter cursor-pointer">
                <option value="this-month">Bulan Ini</option>
                <option value="this-quarter">Kuartal Ini (Q2)</option>
                <option value="last-quarter">Kuartal Sebelumnya</option>
              </select>
            </div>
          </div>
          <div className="p-3 bg-blue-50 border border-blue-100 rounded text-enterprise-neutralSecondary leading-relaxed">
            <span className="font-semibold text-brand-classic block mb-0.5">Metode Kompilasi</span>
            Sistem NexaSCM akan mengumpulkan log pengapalan kargo, rasio defect material supplier, dan ketepatan waktu pengiriman ekspedisi untuk periode yang dipilih guna mengekstrak Executive Summary otomatis.
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Reports;
