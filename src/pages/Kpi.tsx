import React, { useState, useMemo } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Filter } from '../components/Filter';
import { useToast } from '../hooks/useToast';
import {
  TrendingUp,
  Award,
  Truck,
  Shield,
  Activity,
  AlertTriangle,
  FileDown,
  ChevronRight,
  ClipboardList,
  Clock
} from 'lucide-react';
import { mockSuppliers, mockLogisticsPartners, criticalAlerts } from '../data/mockScmData';
import { type Supplier, type LogisticsPartner } from '../types';

export const Kpi: React.FC = () => {
  const { showToast } = useToast();

  // Filters State
  const [monthFilter, setMonthFilter] = useState('June');
  const [quarterFilter, setQuarterFilter] = useState('Q2');
  const [yearFilter, setYearFilter] = useState('2026');
  const [regionFilter, setRegionFilter] = useState('all');

  const handleExport = () => {
    showToast('Laporan Kinerja KPI SCM berhasil diekspor ke PDF (NexaSCM_KPI_Scorecard.pdf).', 'success');
  };

  // Top performers
  const topSuppliers = useMemo(() => {
    return [...mockSuppliers]
      .filter(s => s.status === 'Active')
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  }, []);

  const topLogistics = useMemo(() => {
    return [...mockLogisticsPartners]
      .filter(l => l.status === 'Active')
      .sort((a, b) => (b.performanceScore || 0) - (a.performanceScore || 0))
      .slice(0, 3);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header & Export Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 select-none">
        <div>
          <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
            Metrik & Kinerja KPI Rantai Pasok (Executive)
          </h2>
          <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
            Platform Optimasi Rantai Pasok dan Distribusi Regional – Monitoring Indikator SCM Utama
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Filters toolbar */}
          <Filter
            options={[
              { label: 'Januari', value: 'January' },
              { label: 'Februari', value: 'February' },
              { label: 'Maret', value: 'March' },
              { label: 'April', value: 'April' },
              { label: 'Mei', value: 'May' },
              { label: 'Juni', value: 'June' }
            ]}
            selectedValue={monthFilter}
            onChange={setMonthFilter}
          />
          <Filter
            options={[
              { label: 'Kuartal I (Q1)', value: 'Q1' },
              { label: 'Kuartal II (Q2)', value: 'Q2' }
            ]}
            selectedValue={quarterFilter}
            onChange={setQuarterFilter}
          />
          <Filter
            options={[
              { label: 'Tahun 2026', value: '2026' },
              { label: 'Tahun 2025', value: '2025' }
            ]}
            selectedValue={yearFilter}
            onChange={setYearFilter}
          />
          <Filter
            options={[
              { label: 'Semua Region', value: 'all' },
              { label: 'Jawa & Banten', value: 'jawa' },
              { label: 'Luar Jawa', value: 'luar' }
            ]}
            selectedValue={regionFilter}
            onChange={setRegionFilter}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            leftIcon={<FileDown className="w-4 h-4" />}
          >
            Export KPI
          </Button>
        </div>
      </div>

      {/* Top 6 KPI summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card title="Overall KPI" footer={<Badge color="warning">Target 95.0%</Badge>}>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-enterprise-warning" />
            <span className="text-2xl font-extrabold text-enterprise-warning">91.4%</span>
          </div>
        </Card>
        <Card title="Supplier KPI" footer={<Badge color="warning">Target 95.0%</Badge>}>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-brand-classic" />
            <span className="text-2xl font-extrabold text-brand-classic">93.6%</span>
          </div>
        </Card>
        <Card title="Logistics KPI" footer={<Badge color="success">Target 94.0%</Badge>}>
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-enterprise-success" />
            <span className="text-2xl font-extrabold text-enterprise-success">94.9%</span>
          </div>
        </Card>
        <Card title="Quality KPI" footer={<Badge color="success">Target 98.0%</Badge>}>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-enterprise-success" />
            <span className="text-2xl font-extrabold text-enterprise-success">98.4%</span>
          </div>
        </Card>
        <Card title="Delivery KPI" footer={<Badge color="warning">Target 96.0%</Badge>}>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-enterprise-warning" />
            <span className="text-2xl font-extrabold text-enterprise-warning">93.2%</span>
          </div>
        </Card>
        <Card title="Lead Time (Avg)" footer={<Badge color="danger">Target 2.0 Hari</Badge>}>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-enterprise-danger" />
            <span className="text-2xl font-extrabold text-enterprise-danger">2.3</span>
            <span className="text-xs text-enterprise-neutralSecondary">Hari</span>
          </div>
        </Card>
      </div>

      {/* Large SVG Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly KPI Trend (Area Chart) */}
        <Card
          title="Monthly KPI Trend"
          subtitle="Progres target keseluruhan (Semester 1)"
          className="lg:col-span-8"
        >
          <div className="h-64 flex items-center justify-center">
            <svg viewBox="0 0 500 180" className="w-full h-full">
              <defs>
                <linearGradient id="kpiArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0078d4" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#0078d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grids */}
              <line x1="50" y1="20" x2="450" y2="20" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="70" x2="450" y2="70" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="120" x2="450" y2="120" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="150" x2="450" y2="150" stroke="#a19f9d" />

              <path
                d="M 50 135 L 130 120 L 210 100 L 290 50 L 370 58 L 450 40 L 450 150 L 50 150 Z"
                fill="url(#kpiArea)"
              />
              <path
                d="M 50 135 L 130 120 L 210 100 L 290 50 L 370 58 L 450 40"
                fill="none"
                stroke="#0078d4"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {[
                { x: 50, y: 135, val: '88.5%', label: 'Jan' },
                { x: 130, y: 120, val: '89.2%', label: 'Feb' },
                { x: 210, y: 100, val: '90.1%', label: 'Mar' },
                { x: 290, y: 50, val: '91.0%', label: 'Apr' },
                { x: 370, y: 58, val: '90.5%', label: 'May' },
                { x: 450, y: 40, val: '91.4%', label: 'Jun' }
              ].map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#fff" stroke="#0078d4" strokeWidth="2.5" />
                  <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#323130">{pt.val}</text>
                  <text x={pt.x} y="165" textAnchor="middle" fontSize="9" fill="#605e5c" fontWeight="medium">{pt.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Quality Trend Chart */}
        <Card
          title="Quality & Defect Trend"
          subtitle="Rasio kelaikan material (%)"
          className="lg:col-span-4"
        >
          <div className="h-64 flex items-center justify-center">
            <svg viewBox="0 0 250 180" className="w-full h-full">
              <line x1="40" y1="30" x2="220" y2="30" stroke="#edebe9" strokeDasharray="3" />
              <line x1="40" y1="80" x2="220" y2="80" stroke="#edebe9" strokeDasharray="3" />
              <line x1="40" y1="130" x2="220" y2="130" stroke="#edebe9" strokeDasharray="3" />
              <line x1="40" y1="150" x2="220" y2="150" stroke="#a19f9d" />

              {/* Path */}
              <path
                d="M 40 50 L 100 45 L 160 35 L 220 32"
                fill="none"
                stroke="#107c41"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[
                { x: 40, y: 50, val: '98.0%', label: 'Mar' },
                { x: 100, y: 45, val: '98.2%', label: 'Apr' },
                { x: 160, y: 35, val: '98.4%', label: 'May' },
                { x: 220, y: 32, val: '98.4%', label: 'Jun' }
              ].map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.x} cy={pt.y} r="3.5" fill="#fff" stroke="#107c41" strokeWidth="2.5" />
                  <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#323130">{pt.val}</text>
                  <text x={pt.x} y="165" textAnchor="middle" fontSize="8" fill="#605e5c">{pt.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Supplier Performance Bar Comparison */}
        <Card
          title="Supplier Performance Overview"
          subtitle="Rata-rata OTD & Kualitas bahan baku per kategori"
          className="lg:col-span-6"
        >
          <div className="h-60 flex items-center justify-center">
            <svg viewBox="0 0 500 180" className="w-full h-full">
              <line x1="50" y1="30" x2="460" y2="30" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="90" x2="460" y2="90" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="140" x2="460" y2="140" stroke="#a19f9d" />

              {/* Grouped bar charts */}
              {[
                { label: 'Raw Mat.', otd: 94.2, qual: 99.1, x: 70 },
                { label: 'Packaging', otd: 95.8, qual: 96.5, x: 170 },
                { label: 'Logistics', otd: 89.6, qual: 94.2, x: 270 },
                { label: 'Component', otd: 91.1, qual: 92.5, x: 370 }
              ].map((bar, idx) => (
                <g key={idx}>
                  {/* OTD bar (classic blue) */}
                  <rect x={bar.x} y={140 - (bar.otd * 1.0)} width="16" height={bar.otd * 1.0} fill="#0078d4" rx="2" />
                  <text x={bar.x + 8} y={132 - (bar.otd * 1.0)} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#323130">{bar.otd}%</text>

                  {/* Quality bar (success green) */}
                  <rect x={bar.x + 20} y={140 - (bar.qual * 1.0)} width="16" height={bar.qual * 1.0} fill="#107c41" rx="2" />
                  <text x={bar.x + 28} y={132 - (bar.qual * 1.0)} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#323130">{bar.qual}%</text>

                  <text x={bar.x + 18} y="155" textAnchor="middle" fontSize="9" fill="#605e5c" fontWeight="semibold">{bar.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Logistics Performance Chart */}
        <Card
          title="Logistics Routes Scorecard"
          subtitle="Tingkat ketepatan ekspedisi utama"
          className="lg:col-span-6"
        >
          <div className="h-60 flex items-center justify-center">
            <svg viewBox="0 0 500 180" className="w-full h-full">
              <line x1="50" y1="30" x2="460" y2="30" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="90" x2="460" y2="90" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="140" x2="460" y2="140" stroke="#a19f9d" />

              {[
                { name: 'CepatTepat', otd: 96.8, util: 88.4, x: 70 },
                { name: 'Samudra', otd: 91.2, util: 92.5, x: 170 },
                { name: 'NCE Cargo', otd: 98.5, util: 76.2, x: 270 },
                { name: 'Celebes Trans', otd: 93.0, util: 85.0, x: 370 }
              ].map((item, idx) => (
                <g key={idx}>
                  <rect x={item.x} y={140 - (item.otd * 1.0)} width="16" height={item.otd * 1.0} fill="#8a2be2" rx="2" />
                  <text x={item.x + 8} y={132 - (item.otd * 1.0)} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#323130">{item.otd}%</text>

                  <rect x={item.x + 20} y={140 - (item.util * 1.0)} width="16" height={item.util * 1.0} fill="#008b8b" rx="2" />
                  <text x={item.x + 28} y={132 - (item.util * 1.0)} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#323130">{item.util}%</text>

                  <text x={item.x + 18} y="155" textAnchor="middle" fontSize="9" fill="#605e5c" fontWeight="semibold">{item.name}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>
      </div>

      {/* Grid Table lists below charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Performers Lists */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Top Suppliers */}
          <Card title="Top 3 Suppliers" subtitle="Rating & Kepatuhan Terbaik">
            <div className="divide-y divide-brand-border -my-2.5">
              {topSuppliers.map((s: Supplier, idx: number) => (
                <div key={s.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand-classic text-sm">#{idx + 1}</span>
                    <div className="flex flex-col">
                      <span className="font-semibold text-enterprise-neutralPrimary">{s.name}</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary">{s.category}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-enterprise-success block">{s.onTimeDeliveryRate}% OTD</span>
                    <span className="text-[10px] text-enterprise-neutralSecondary">{s.rating} ★ Rating</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Logistics Partners */}
          <Card title="Top 3 Logistics Partners" subtitle="Skor Pengiriman Tertinggi">
            <div className="divide-y divide-brand-border -my-2.5">
              {topLogistics.map((l: LogisticsPartner, idx: number) => (
                <div key={l.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-700 text-sm">#{idx + 1}</span>
                    <div className="flex flex-col">
                      <span className="font-semibold text-enterprise-neutralPrimary">{l.name}</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary">{l.serviceType}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-brand-classic block">{l.onTimeLogisticsRate}% OTD</span>
                    <span className="text-[10px] text-enterprise-neutralSecondary">Score: {l.performanceScore}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Critical Alerts & Pending actions */}
        <div className="lg:col-span-4 space-y-6">
          <Card title="KPI Alerts & Actions" subtitle="Indikator deviasi regional">
            <div className="space-y-4 text-xs">
              <div className="divide-y divide-brand-border -my-2">
                {criticalAlerts.slice(0, 2).map((alert) => (
                  <div key={alert.id} className="py-2 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-enterprise-danger flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-enterprise-neutralPrimary leading-relaxed">
                        {alert.message}
                      </p>
                      <span className="text-[10px] text-enterprise-neutralSecondary">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pending Actions list */}
              <div className="border-t border-brand-border pt-3.5 space-y-3">
                <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Tindakan Menunggu Persetujuan</span>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2.5 bg-enterprise-neutralLighter border border-brand-border rounded cursor-pointer hover:border-brand-classic transition-colors">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-brand-classic" />
                      <span className="font-medium text-enterprise-neutralPrimary">Revisi Kontrak CV Tani Maju</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-enterprise-neutralSecondary" />
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-enterprise-neutralLighter border border-brand-border rounded cursor-pointer hover:border-brand-classic transition-colors">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-brand-classic" />
                      <span className="font-medium text-enterprise-neutralPrimary">Verifikasi Dokumen Hub Semarang</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-enterprise-neutralSecondary" />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default Kpi;
