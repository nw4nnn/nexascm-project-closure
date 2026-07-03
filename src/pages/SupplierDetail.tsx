import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import {
  ArrowLeft,
  Building,
  User,
  Phone,
  Mail,
  Calendar,
  Layers,
  CheckCircle,
  TrendingUp,
  Shield,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { mockSuppliers } from '../data/mockScmData';

export const SupplierDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Resolve supplier by parameter ID or fallback to SUP-001
  const supplier = mockSuppliers.find(s => s.id === id) || mockSuppliers[0];

  // Grade color helper
  const gradeColors = {
    Excellent: 'success' as const,
    Good: 'info' as const,
    Warning: 'warning' as const,
    Critical: 'danger' as const
  };

  // Mock SCM audit timeline records
  const auditHistory = [
    { date: '2026-06-15', score: '98%', status: 'Lolos (Excellent)', auditor: 'Pratiwi Kusuma' },
    { date: '2025-12-10', score: '96%', status: 'Lolos (Good)', auditor: 'Sarah Amelia' },
    { date: '2025-06-08', score: '92%', status: 'Lolos (Good)', auditor: 'Diana Putri' }
  ];

  // Mock shipment history data
  const shipmentHistory = [
    { id: 'SHP-7718', date: '2026-07-02', item: 'Bahan Baku Silika A', weight: '24 Ton', status: 'Tepat Waktu' },
    { id: 'SHP-7650', date: '2026-06-25', item: 'Bahan Baku Silika A', weight: '18 Ton', status: 'Tepat Waktu' },
    { id: 'SHP-7589', date: '2026-06-18', item: 'Kemasan Box Karton', weight: '12 Ton', status: 'Terlambat 3 Jam' },
    { id: 'SHP-7491', date: '2026-06-10', item: 'Bahan Baku Silika A', weight: '22 Ton', status: 'Tepat Waktu' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="flex items-center gap-4 select-none">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('/suppliers')}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Kembali
        </Button>
        <div>
          <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
            Detail Supplier: {supplier.name}
          </h2>
          <p className="text-xs text-enterprise-neutralSecondary">
            ID Supplier: {supplier.id} | Kode: {supplier.code}
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card title="Quality Score" subtitle="Target >98.0%">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 text-enterprise-success rounded-full">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-2xl font-extrabold text-enterprise-success">
                {supplier.qualityScore}%
              </span>
              <p className="text-[10px] text-enterprise-neutralSecondary font-medium">Sangat Baik</p>
            </div>
          </div>
        </Card>

        <Card title="On-Time Delivery" subtitle="Target >95.0%">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-brand-classic rounded-full">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-2xl font-extrabold text-brand-classic">
                {supplier.onTimeDeliveryRate}%
              </span>
              <p className="text-[10px] text-enterprise-neutralSecondary font-medium">Region Indonesia</p>
            </div>
          </div>
        </Card>

        <Card title="Skor Kepatuhan" subtitle="SLA & Regulasi ISO">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-brand-classic rounded-full">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-2xl font-extrabold text-enterprise-neutralPrimary">
                {supplier.complianceRate}%
              </span>
              <p className="text-[10px] text-enterprise-neutralSecondary font-medium">Sesuai Standard</p>
            </div>
          </div>
        </Card>

        <Card title="Performance Grade" subtitle="Evaluasi Scorecard">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-enterprise-neutralLighter text-enterprise-neutralPrimary rounded-full">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <Badge color={gradeColors[supplier.performanceGrade || 'Good']} className="text-sm font-bold">
                {supplier.performanceGrade}
              </Badge>
              <p className="text-[10px] text-enterprise-neutralSecondary font-medium mt-1">Status: {supplier.status}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Split Layout: Info vs Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: General & Contract Info (4 Units) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Company Information */}
          <Card title="Company Information" subtitle="Detil alamat & kontak legalitas">
            <div className="space-y-4 text-xs select-none">
              <div className="flex items-start gap-3">
                <Building className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Alamat Kantor</span>
                  <span className="text-enterprise-neutralPrimary leading-relaxed block mt-0.5">
                    {supplier.address}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Contact Person</span>
                  <span className="text-enterprise-neutralPrimary font-semibold">{supplier.contactName}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Telepon</span>
                  <span className="text-enterprise-neutralPrimary font-mono">{supplier.phone}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Email</span>
                  <span className="text-enterprise-neutralPrimary font-mono">{supplier.email}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Contract Information */}
          <Card title="Contract Information" subtitle="Kategori & masa berlaku kerja sama">
            <div className="space-y-4 text-xs select-none">
              <div className="flex items-start gap-3">
                <Layers className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Kategori Supplier</span>
                  <Badge color="info" className="mt-1" variant="light">
                    {supplier.category}
                  </Badge>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Masa Berlaku Kontrak</span>
                  <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">
                    {supplier.contractStart || '2025-01-01'} s/d {supplier.contractEnd || '2027-12-31'}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: SVG Charts & Shipment Logs (8 Units) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Multi Trends charts (OTD Trend and Lead Time Trend) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Quality Trend Line */}
            <Card title="Quality Score Trend" subtitle="Histori kelaikan material (Bulanan)">
              <div className="h-44 flex items-center justify-center">
                <svg viewBox="0 0 250 140" className="w-full h-full">
                  <line x1="30" y1="20" x2="230" y2="20" stroke="#edebe9" strokeDasharray="3" />
                  <line x1="30" y1="60" x2="230" y2="60" stroke="#edebe9" strokeDasharray="3" />
                  <line x1="30" y1="100" x2="230" y2="100" stroke="#edebe9" strokeDasharray="3" />
                  <line x1="30" y1="110" x2="230" y2="110" stroke="#a19f9d" />

                  <path
                    d="M 30 90 L 96 85 L 163 35 L 230 30"
                    fill="none"
                    stroke="#107c41"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {[
                    { x: 30, y: 90, val: '95%', m: 'Mar' },
                    { x: 96, y: 85, val: '96%', m: 'Apr' },
                    { x: 163, y: 35, val: '98%', m: 'May' },
                    { x: 230, y: 30, val: '99%', m: 'Jun' }
                  ].map((pt, idx) => (
                    <g key={idx}>
                      <circle cx={pt.x} cy={pt.y} r="3" fill="#fff" stroke="#107c41" strokeWidth="2" />
                      <text x={pt.x} y={pt.y - 8} textAnchor="middle" fontSize="7" fontWeight="bold" fill="#323130">{pt.val}</text>
                      <text x={pt.x} y="124" textAnchor="middle" fontSize="7" fill="#605e5c">{pt.m}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </Card>

            {/* Lead Time Trend */}
            <Card title="Lead Time Trend" subtitle="Kecepatan waktu respons pasokan (Hari)">
              <div className="h-44 flex items-center justify-center">
                <svg viewBox="0 0 250 140" className="w-full h-full">
                  <line x1="30" y1="20" x2="230" y2="20" stroke="#edebe9" strokeDasharray="3" />
                  <line x1="30" y1="60" x2="230" y2="60" stroke="#edebe9" strokeDasharray="3" />
                  <line x1="30" y1="100" x2="230" y2="100" stroke="#edebe9" strokeDasharray="3" />
                  <line x1="30" y1="110" x2="230" y2="110" stroke="#a19f9d" />

                  <path
                    d="M 30 35 L 96 45 L 163 55 L 230 75"
                    fill="none"
                    stroke="#0078d4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {[
                    { x: 30, y: 35, val: '1.2h', m: 'Mar' },
                    { x: 96, y: 45, val: '1.5h', m: 'Apr' },
                    { x: 163, y: 55, val: '1.8h', m: 'May' },
                    { x: 230, y: 75, val: '2.3h', m: 'Jun' }
                  ].map((pt, idx) => (
                    <g key={idx}>
                      <circle cx={pt.x} cy={pt.y} r="3" fill="#fff" stroke="#0078d4" strokeWidth="2" />
                      <text x={pt.x} y={pt.y - 8} textAnchor="middle" fontSize="7" fontWeight="bold" fill="#323130">{pt.val}</text>
                      <text x={pt.x} y="124" textAnchor="middle" fontSize="7" fill="#605e5c">{pt.m}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </Card>
          </div>

          {/* Shipment History Table */}
          <div className="space-y-2">
            <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold px-1">
              Shipment History (Log Pengapalan Q2)
            </span>
            <div className="w-full overflow-x-auto border border-brand-border rounded bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-enterprise-neutralLighter text-enterprise-neutralSecondary font-semibold border-b border-brand-border uppercase">
                  <tr>
                    <th className="px-4 py-3">ID Shipment</th>
                    <th className="px-4 py-3">Tanggal Tiba</th>
                    <th className="px-4 py-3">Jenis Barang</th>
                    <th className="px-4 py-3">Berat Tonnage</th>
                    <th className="px-4 py-3">Status Pengiriman</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border text-enterprise-neutralPrimary">
                  {shipmentHistory.map((ship) => (
                    <tr key={ship.id} className="hover:bg-brand-selected">
                      <td className="px-4 py-3.5 font-mono font-semibold">{ship.id}</td>
                      <td className="px-4 py-3.5 font-mono">{ship.date}</td>
                      <td className="px-4 py-3.5">{ship.item}</td>
                      <td className="px-4 py-3.5 font-mono font-semibold">{ship.weight}</td>
                      <td className="px-4 py-3.5">
                        <Badge color={ship.status.includes('Tepat') ? 'success' : 'warning'}>
                          {ship.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Grid: Evaluation Notes & Audit logs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Audit History */}
            <Card title="Audit History" subtitle="Rekam kepatuhan ISO pabrik">
              <div className="space-y-3.5 text-xs select-none">
                {auditHistory.map((aud, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-brand-border pb-2 last:border-b-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="font-semibold text-enterprise-neutralPrimary">Audit ISO - {aud.date}</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary">Auditor: {aud.auditor}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-enterprise-success block">{aud.score} Score</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary">{aud.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Performance Notes & Recommendations */}
            <Card title="Performance Notes & Advice" subtitle="Rekomendasi perbaikan SCM">
              <div className="space-y-4 text-xs select-none leading-relaxed">
                <div className="p-3 bg-red-50 border border-red-100 rounded text-enterprise-neutralSecondary">
                  <div className="flex items-center gap-1.5 text-enterprise-danger font-semibold mb-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Rencana Perbaikan KPI</span>
                  </div>
                  <p>
                    OTD rate mengalami penurunan ke 92.4% di rute Bandung Barat akibat koordinasi antrean bongkar muat. Direkomendasikan menambah slot pre-booking pelabuhan kargo.
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold mb-1">Catatan Kepatuhan SLA</span>
                  <p className="text-enterprise-neutralPrimary">
                    Mitra memenuhi standar audit ISO-9001. Pertahankan rasio defect kemasan di bawah target deviasi region (&lt;1.5%).
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Activity Timeline */}
          <Card title="Activity Timeline" subtitle="Riwayat koordinasi operasional">
            <div className="space-y-3.5 relative pl-4 border-l border-brand-border text-xs -my-1">
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-brand-classic w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">03 Juli 2026</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Penandatanganan Perpanjangan Kontrak Q3 - Q4</span>
                <span className="text-[10px] text-enterprise-neutralSecondary">Kategori: Raw Materials Silika</span>
              </div>
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-enterprise-success w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">15 Juni 2026</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Hasil Audit Tahunan Diterbitkan</span>
                <span className="text-[10px] text-enterprise-neutralSecondary">Score: 98% (Sertifikat Kepatuhan Terlampir)</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default SupplierDetail;
