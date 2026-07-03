import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Table, type Column } from '../components/Table';
import { useToast } from '../hooks/useToast';
import {
  FileDown,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Plus
} from 'lucide-react';
import {
  executiveMetrics,
  regionalDistribution,
  recentActivities,
  criticalAlerts,
  mockSuppliers
} from '../data/mockScmData';

interface TableSupplierRow {
  id: string;
  name: string;
  code: string;
  category: string;
  onTimeDeliveryRate: number;
  qualityScore: number;
  status: 'Active' | 'Under Review' | 'Suspended';
}

export const Dashboard: React.FC = () => {
  const { showToast } = useToast();
  const [refreshing, setRefreshing] = useState(false);

  // Filter top 5 suppliers for the table matching SCM metrics
  const topSuppliersData: TableSupplierRow[] = mockSuppliers
    .slice(0, 5)
    .map(sup => ({
      id: sup.id,
      name: sup.name,
      code: sup.code,
      category: sup.category,
      onTimeDeliveryRate: sup.onTimeDeliveryRate,
      qualityScore: sup.qualityScore,
      status: sup.status
    }));

  const handleRefresh = () => {
    setRefreshing(true);
    showToast('Menghubungkan ke regional hub logistik...', 'info');

    setTimeout(() => {
      setRefreshing(false);
      showToast('Data monitoring SCM berhasil diperbarui dari pusat.', 'success');
    }, 1200);
  };

  const handleGenerateReport = () => {
    showToast('Sukses menerbitkan laporan ringkasan eksekutif SCM Kuartal II.', 'success');
  };

  const handleExportDashboard = () => {
    showToast('Data dashboard berhasil diekspor ke file Excel (NexaSCM_Executive_Export.xlsx).', 'success');
  };

  // Table columns definition
  const tableColumns: Column<TableSupplierRow>[] = [
    {
      header: 'Nama Supplier',
      accessorKey: 'name',
      cell: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-enterprise-neutralPrimary">{row.name}</span>
          <span className="text-[10px] text-enterprise-neutralSecondary">{row.code}</span>
        </div>
      )
    },
    {
      header: 'Kategori',
      accessorKey: 'category',
      cell: (row) => <span className="text-xs text-enterprise-neutralSecondary">{row.category}</span>
    },
    {
      header: 'Ketepatan Waktu',
      accessorKey: 'onTimeDeliveryRate',
      cell: (row) => (
        <span className={`font-semibold ${row.onTimeDeliveryRate >= 95 ? 'text-enterprise-success' : 'text-enterprise-warning'}`}>
          {row.onTimeDeliveryRate}%
        </span>
      )
    },
    {
      header: 'Kualitas',
      accessorKey: 'qualityScore',
      cell: (row) => <span className="font-semibold text-enterprise-neutralPrimary">{row.qualityScore}%</span>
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
        return <Badge color={colors[row.status]}>{row.status}</Badge>;
      }
    }
  ];

  // Calculate Dashoffset for SVG Gauge Dial
  // Circle circumference is 2 * PI * r = 2 * 3.14 * 35 = 219.9.
  // The gauge represents 75% of a full circle (arc path starts from left-bottom to right-bottom).
  // Total gauge path length is roughly 150.
  // 93.2% OTD translates to offset
  const progressPercent = executiveMetrics.onTimeDelivery / 100;
  const strokeDashoffset = 150 - 150 * progressPercent;

  return (
    <div className="space-y-6">
      {/* Title & Quick Actions Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 select-none">
        <div>
          <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
            Executive Performance Dashboard
          </h2>
          <p className="text-xs text-enterprise-neutralSecondary mt-0.5">
            Optimasi Rantai Pasok dan Distribusi Regional – Monitoring Supplier & Mitra Logistik
          </p>
        </div>

        {/* Quick Actions Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerateReport}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Generate Report
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportDashboard}
            leftIcon={<FileDown className="w-4 h-4" />}
          >
            Export Dashboard
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleRefresh}
            isLoading={refreshing}
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Refresh Data
          </Button>
        </div>
      </div>

      {/* KPI Overview Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card
          title="Total Suppliers"
          isLoading={refreshing}
          footer={<span>Tercatat aktif di region</span>}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-enterprise-neutralPrimary">
              {executiveMetrics.totalSuppliers}
            </span>
          </div>
        </Card>

        <Card
          title="Active Suppliers"
          isLoading={refreshing}
          footer={<Badge color="success">93.7% Keaktifan</Badge>}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-enterprise-success">
              {executiveMetrics.activeSuppliers}
            </span>
          </div>
        </Card>

        <Card
          title="Mitra Logistik"
          isLoading={refreshing}
          footer={<span>Regional Jawa & Banten</span>}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-enterprise-neutralPrimary text-indigo-700">
              {executiveMetrics.logisticsPartners}
            </span>
          </div>
        </Card>

        <Card
          title="Overall KPI"
          isLoading={refreshing}
          footer={<Badge color="warning">Target 95.0%</Badge>}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-enterprise-warning">
              {executiveMetrics.overallKpi}%
            </span>
          </div>
        </Card>

        <Card
          title="On-Time Delivery"
          isLoading={refreshing}
          footer={<Badge color="warning">Target 96.0%</Badge>}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-enterprise-warning">
              {executiveMetrics.onTimeDelivery}%
            </span>
          </div>
        </Card>

        <Card
          title="Avg Lead Time"
          isLoading={refreshing}
          footer={<Badge color="danger">Target 2.0 Hari</Badge>}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-enterprise-danger">
              {executiveMetrics.avgLeadTime}
            </span>
            <span className="text-xs text-enterprise-neutralSecondary font-medium">Hari</span>
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly KPI Trend (SVG Line/Area Chart) */}
        <Card
          title="Monthly KPI Trend"
          subtitle="Histori performa rantai pasok semester 1"
          isLoading={refreshing}
          className="lg:col-span-6"
        >
          <div className="h-56 flex items-center justify-center">
            <svg viewBox="0 0 500 200" className="w-full h-full">
              {/* Gradients */}
              <defs>
                <linearGradient id="kpiAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0078d4" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0078d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Gridlines */}
              <line x1="50" y1="30" x2="450" y2="30" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="80" x2="450" y2="80" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="130" x2="450" y2="130" stroke="#edebe9" strokeDasharray="3" />
              <line x1="50" y1="170" x2="450" y2="170" stroke="#a19f9d" strokeWidth="1" />

              {/* Line Area & Path */}
              {/* Point math: X coords from 50 to 450 (step 80). Y coords inverted (170 is bottom, 30 is top) */}
              <path
                d="M 50 142.5 L 130 132.0 L 210 118.5 L 290 50.0 L 370 57.5 L 450 44.0 L 450 170 L 50 170 Z"
                fill="url(#kpiAreaGradient)"
              />
              <path
                d="M 50 142.5 L 130 132.0 L 210 118.5 L 290 50.0 L 370 57.5 L 450 44.0"
                fill="none"
                stroke="#0078d4"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data circles & text */}
              {[
                { x: 50, y: 142.5, val: '88.5%', month: 'Jan' },
                { x: 130, y: 132.0, val: '89.2%', month: 'Feb' },
                { x: 210, y: 118.5, val: '90.1%', month: 'Mar' },
                { x: 290, y: 50.0, val: '91.0%', month: 'Apr' },
                { x: 370, y: 57.5, val: '90.5%', month: 'May' },
                { x: 450, y: 44.0, val: '91.4%', month: 'Jun' }
              ].map((pt, idx) => (
                <g key={idx} className="group cursor-pointer">
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="4.5"
                    fill="#ffffff"
                    stroke="#0078d4"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 12}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#323130"
                  >
                    {pt.val}
                  </text>
                  <text
                    x={pt.x}
                    y="188"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#605e5c"
                    fontWeight="medium"
                  >
                    {pt.month}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Supplier Performance (SVG Bar Chart) */}
        <Card
          title="Supplier Performance"
          subtitle="Ketepatan waktu pasokan per kategori (%)"
          isLoading={refreshing}
          className="lg:col-span-6"
        >
          <div className="h-56 flex items-center justify-center">
            <svg viewBox="0 0 500 200" className="w-full h-full">
              {/* Horizontal gridlines */}
              <line x1="60" y1="30" x2="460" y2="30" stroke="#edebe9" strokeDasharray="3" />
              <line x1="60" y1="90" x2="460" y2="90" stroke="#edebe9" strokeDasharray="3" />
              <line x1="60" y1="160" x2="460" y2="160" stroke="#a19f9d" strokeWidth="1" />

              {/* Render 4 Category Bars */}
              {[
                { x: 95, height: 122.5, val: '94.2%', label: 'Raw Mat.', color: '#0078d4' },
                { x: 195, height: 124.5, val: '95.8%', label: 'Packaging', color: '#107c41' },
                { x: 295, height: 116.5, val: '89.6%', label: 'Logistics', color: '#8a2be2' },
                { x: 395, height: 118.4, val: '91.1%', label: 'Comp. Parts', color: '#d83b01' }
              ].map((bar, idx) => (
                <g key={idx}>
                  {/* Background track */}
                  <rect
                    x={bar.x}
                    y="30"
                    width="30"
                    height="130"
                    fill="#faf9f8"
                    rx="3"
                  />
                  {/* Actual bar */}
                  <rect
                    x={bar.x}
                    y={160 - bar.height}
                    width="30"
                    height={bar.height}
                    fill={bar.color}
                    rx="3"
                    className="hover:opacity-85 transition-opacity cursor-pointer"
                  />
                  {/* Top value text */}
                  <text
                    x={bar.x + 15}
                    y={150 - bar.height}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#323130"
                  >
                    {bar.val}
                  </text>
                  {/* X Axis Label */}
                  <text
                    x={bar.x + 15}
                    y="180"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#605e5c"
                    fontWeight="semibold"
                  >
                    {bar.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Delivery Performance Gauge (SVG Dial) */}
        <Card
          title="Delivery Performance"
          subtitle="Rasio ketepatan waktu vs Target 96.0%"
          isLoading={refreshing}
          className="lg:col-span-4"
        >
          <div className="h-52 flex flex-col items-center justify-center relative">
            <svg viewBox="0 0 100 80" className="w-36 h-36">
              {/* Back track arc */}
              <path
                d="M 15 70 A 35 35 0 1 1 85 70"
                fill="none"
                stroke="#edebe9"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Active arc showing OTD (93.2%) */}
              <path
                d="M 15 70 A 35 35 0 1 1 85 70"
                fill="none"
                stroke="#d83b01"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeDasharray="150"
                strokeDashoffset={strokeDashoffset}
              />
            </svg>

            {/* Inner info display */}
            <div className="absolute top-[38%] text-center select-none">
              <span className="text-2xl font-extrabold text-enterprise-neutralPrimary">
                {executiveMetrics.onTimeDelivery}%
              </span>
              <p className="text-[10px] text-enterprise-neutralSecondary font-semibold uppercase tracking-wider mt-1">
                Kinerja Aktual
              </p>
            </div>

            <div className="text-center text-xs text-enterprise-neutralSecondary mt-2">
              Ambang deviasi: <span className="font-semibold text-enterprise-warning">-2.8%</span>
            </div>
          </div>
        </Card>

        {/* Regional Distribution (Horizontal Progress Bars) */}
        <Card
          title="Regional Distribution"
          subtitle="Persentase volume distribusi rantai pasok"
          isLoading={refreshing}
          className="lg:col-span-8"
        >
          <div className="h-52 flex flex-col justify-center space-y-4 px-2 select-none">
            {regionalDistribution.map((reg, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-enterprise-neutralPrimary">{reg.region}</span>
                  <span className="text-brand-classic">
                    {reg.percentage}% <span className="text-enterprise-neutralTertiary font-medium">({reg.count} Supplier)</span>
                  </span>
                </div>
                <div className="w-full bg-enterprise-neutralLight h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-brand-classic h-full rounded-full transition-all duration-500"
                    style={{ width: `${reg.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Grid: Tables & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top 5 Suppliers Table */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-base font-bold text-enterprise-neutralPrimary">
              Top 5 Supplier Regional
            </h3>
            <span className="text-xs text-enterprise-neutralSecondary font-semibold">Aktual Q2</span>
          </div>
          <Table
            columns={tableColumns}
            data={topSuppliersData}
            isLoading={refreshing}
          />
        </div>

        {/* Right side: Activities & Alerts */}
        <div className="lg:col-span-4 space-y-6">
          {/* Critical Alerts */}
          <Card title="Critical Alerts" subtitle="Indikator deviasi regional" isLoading={refreshing} className="border-red-100">
            <div className="divide-y divide-brand-border -my-2.5">
              {criticalAlerts.map((alert) => {
                const isCrit = alert.severity === 'critical';
                const isWarn = alert.severity === 'warning';
                return (
                  <div key={alert.id} className="py-2.5 flex items-start gap-2.5">
                    {isCrit && <AlertCircle className="w-4 h-4 text-enterprise-danger flex-shrink-0 mt-0.5" />}
                    {isWarn && <AlertTriangle className="w-4 h-4 text-enterprise-warning flex-shrink-0 mt-0.5" />}
                    {!isCrit && !isWarn && <CheckCircle className="w-4 h-4 text-brand-classic flex-shrink-0 mt-0.5" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-enterprise-neutralPrimary leading-snug">
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge color={isCrit ? 'danger' : isWarn ? 'warning' : 'info'} variant="light">
                          {alert.category}
                        </Badge>
                        <span className="text-[10px] text-enterprise-neutralTertiary">{alert.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Recent Activities */}
          <Card title="Recent Activities" subtitle="Log audit sistem NexaSCM" isLoading={refreshing}>
            <div className="divide-y divide-brand-border -my-2.5">
              {recentActivities.map((act) => (
                <div key={act.id} className="py-2.5 flex gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-enterprise-neutralPrimary leading-relaxed">
                      {act.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-enterprise-neutralTertiary mt-1 font-medium">
                      <span>{act.user}</span>
                      <span>{act.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
