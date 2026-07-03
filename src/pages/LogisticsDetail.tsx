import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import {
  ArrowLeft,
  Calendar,
  User,
  Phone,
  Mail,
  TrendingUp,
  CheckCircle,
  Clock,
  Activity,
  AlertTriangle,
  Building,
  Shield,
  Truck
} from 'lucide-react';
import { mockLogisticsPartners } from '../data/mockScmData';

export const LogisticsDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Find partner in database or default to LOG-001
  const partner = mockLogisticsPartners.find(p => p.id === id) || mockLogisticsPartners[0];

  // Helper values
  const score = partner.performanceScore || 90;
  let gradeColor: 'success' | 'info' | 'warning' | 'danger' = 'info';
  let gradeLabel = 'Good';

  if (score >= 95) {
    gradeColor = 'success';
    gradeLabel = 'Excellent';
  } else if (score >= 90) {
    gradeColor = 'info';
    gradeLabel = 'Good';
  } else if (score >= 80) {
    gradeColor = 'warning';
    gradeLabel = 'Warning';
  } else {
    gradeColor = 'danger';
    gradeLabel = 'Critical';
  }

  // Mock SCM recent deliveries table records
  const recentDeliveries = [
    { id: 'DEL-8812', destination: 'Gudang Utama Jakarta', leadTime: '1.2 Hari', status: 'Selesai tepat waktu' },
    { id: 'DEL-8760', destination: 'Hub Regional Semarang', leadTime: '1.8 Hari', status: 'Selesai tepat waktu' },
    { id: 'DEL-8610', destination: 'Pabrik Component Surabaya', leadTime: '2.5 Hari', status: 'Terlambat 4 Jam' },
    { id: 'DEL-8590', destination: 'Hub Regional Bandung', leadTime: '1.4 Hari', status: 'Selesai tepat waktu' }
  ];

  // Mock SCM regional audit history
  const auditHistory = [
    { date: '2026-05-10', auditor: 'Adi Haryono', score: '97%', result: 'Sesuai SLA' },
    { date: '2025-11-15', auditor: 'Diana Putri', score: '94%', result: 'Sesuai SLA' }
  ];

  return (
    <div className="space-y-6">
      {/* Top action header */}
      <div className="flex items-center gap-4 select-none">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('/logistics')}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Kembali
        </Button>
        <div>
          <h2 className="text-xl font-bold text-enterprise-neutralPrimary">
            Detail Mitra Logistik: {partner.name}
          </h2>
          <p className="text-xs text-enterprise-neutralSecondary">
            Kode Mitra: {partner.code} | Layanan: {partner.serviceType}
          </p>
        </div>
      </div>

      {/* Performance Score Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        <Card title="Performance Score" subtitle="Evaluasi regional Q2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-brand-classic rounded-full">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-enterprise-neutralPrimary">
                {score}
              </span>
              <Badge color={gradeColor} className="ml-1 text-[10px] py-0.5">
                {gradeLabel}
              </Badge>
            </div>
          </div>
        </Card>

        <Card title="On-Time Delivery" subtitle="Rasio ketepatan waktu">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 text-enterprise-success rounded-full">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-enterprise-success">
                {partner.onTimeLogisticsRate}%
              </span>
            </div>
          </div>
        </Card>

        <Card title="Average Lead Time" subtitle="Waktu transit rata-rata">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-enterprise-neutralLighter text-enterprise-neutralPrimary rounded-full">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-enterprise-neutralPrimary">
                {partner.leadTimeDays}
              </span>
              <span className="text-xs text-enterprise-neutralSecondary font-medium ml-1">Hari</span>
            </div>
          </div>
        </Card>

        <Card title="Delivery Success Rate" subtitle="Kargo bebas insiden">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-brand-classic rounded-full">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-enterprise-neutralPrimary">
                {(100 - (partner.incidentRate || 0.1)).toFixed(1)}%
              </span>
            </div>
          </div>
        </Card>

        <Card title="Fleet Utilization" subtitle="Kapasitas muat aktif">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-50 text-indigo-600 rounded-full">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-indigo-600">
                {partner.loadCapacityUtilization}%
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Grid content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 units): Charts, tables & audits */}
        <div className="lg:col-span-8 space-y-6">
          {/* Monthly Performance Trend */}
          <Card title="Monthly Performance Trend" subtitle="Volume sukses bongkar muat kargo (Sem. I)">
            <div className="h-56 flex items-center justify-center">
              <svg viewBox="0 0 500 160" className="w-full h-full">
                <line x1="50" y1="20" x2="450" y2="20" stroke="#edebe9" strokeDasharray="3" />
                <line x1="50" y1="70" x2="450" y2="70" stroke="#edebe9" strokeDasharray="3" />
                <line x1="50" y1="120" x2="450" y2="120" stroke="#edebe9" strokeDasharray="3" />
                <line x1="50" y1="135" x2="450" y2="135" stroke="#a19f9d" />

                <path
                  d="M 50 120 L 130 110 L 210 95 L 290 105 L 370 85 L 450 60"
                  fill="none"
                  stroke="#0078d4"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {[
                  { x: 50, y: 120, val: '450', m: 'Jan' },
                  { x: 130, y: 110, val: '480', m: 'Feb' },
                  { x: 210, y: 95, val: '510', m: 'Mar' },
                  { x: 290, y: 105, val: '490', m: 'Apr' },
                  { x: 370, y: 85, val: '530', m: 'May' },
                  { x: 450, y: 60, val: '580', m: 'Jun' }
                ].map((pt, idx) => (
                  <g key={idx}>
                    <circle cx={pt.x} cy={pt.y} r="3.5" fill="#fff" stroke="#0078d4" strokeWidth="2.5" />
                    <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#323130">{pt.val}</text>
                    <text x={pt.x} y="150" textAnchor="middle" fontSize="8" fill="#605e5c">{pt.m}</text>
                  </g>
                ))}
              </svg>
            </div>
          </Card>

          {/* Recent Deliveries Table */}
          <div className="space-y-2">
            <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold px-1">
              Recent Deliveries Table (Daftar Pengiriman Terakhir)
            </span>
            <div className="w-full overflow-x-auto border border-brand-border rounded bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-enterprise-neutralLighter text-enterprise-neutralSecondary font-semibold border-b border-brand-border uppercase">
                  <tr>
                    <th className="px-4 py-3">ID Pengiriman</th>
                    <th className="px-4 py-3">Destinasi / Hub</th>
                    <th className="px-4 py-3">Lead Time</th>
                    <th className="px-4 py-3">Status Pengiriman</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border text-enterprise-neutralPrimary">
                  {recentDeliveries.map((del) => (
                    <tr key={del.id} className="hover:bg-brand-selected">
                      <td className="px-4 py-3.5 font-mono font-semibold">{del.id}</td>
                      <td className="px-4 py-3.5 font-semibold">{del.destination}</td>
                      <td className="px-4 py-3.5 font-mono">{del.leadTime}</td>
                      <td className="px-4 py-3.5">
                        <Badge color={del.status.includes('tepat') ? 'success' : 'warning'}>
                          {del.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom split: Cost Analysis and Audits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Cost Analysis Card */}
            <Card title="Cost Analysis Card" subtitle="Rasio tarif per ton-km dan efisiensi BBM">
              <div className="space-y-3.5 text-xs select-none">
                <div className="flex justify-between">
                  <span className="text-enterprise-neutralSecondary">Tarif Dasar Darat / Laut</span>
                  <span className="font-mono font-semibold text-enterprise-neutralPrimary">Rp 12.500 / Ton-KM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-enterprise-neutralSecondary">Surcharge Bahan Bakar</span>
                  <span className="font-mono text-enterprise-neutralPrimary font-semibold">+ 4.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-enterprise-neutralSecondary">Efisiensi Angkutan Rute</span>
                  <Badge color="success">Sangat Efisien</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-enterprise-neutralSecondary">Total Tagihan Bulan Lalu</span>
                  <span className="font-mono font-semibold text-brand-classic">Rp 145.890.000</span>
                </div>
              </div>
            </Card>

            {/* Recent Audit History */}
            <Card title="Recent Audit History" subtitle="Catatan kepatuhan audit armada">
              <div className="space-y-3 text-xs select-none">
                {auditHistory.map((aud, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-brand-border pb-2 last:border-b-0 last:pb-0">
                    <div>
                      <span className="font-semibold block text-enterprise-neutralPrimary">Audit SLA Ekspedisi</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary">Auditor: {aud.auditor} | {aud.date}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-enterprise-success block">{aud.score} Score</span>
                      <span className="text-[10px] text-enterprise-neutralSecondary">{aud.result}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Right Column (4 units): Profile, Coverage & Evaluation */}
        <div className="lg:col-span-4 space-y-6">
          {/* Company Information & Profile */}
          <Card title="Company Information" subtitle="Detil registrasi & legalitas">
            <div className="space-y-4 text-xs select-none">
              <div className="flex items-start gap-3">
                <Building className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Alamat Kantor</span>
                  <span className="text-enterprise-neutralPrimary block mt-0.5">
                    Gedung Logistik Nusantara Kav. 8, DKI Jakarta
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Fleet Information</span>
                  <span className="text-enterprise-neutralPrimary font-semibold">{partner.vehicleCount} Unit Kendaraan Aktif</span>
                  <span className="text-[10px] text-enterprise-neutralSecondary block">{partner.activeRoutes} Rute Terpasang</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-enterprise-neutralSecondary mt-0.5" />
                <div>
                  <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold">Contract Information</span>
                  <span className="text-enterprise-neutralPrimary font-medium block">
                    Mulai: {partner.contractStart || '2024-01-01'}
                  </span>
                  <span className="text-enterprise-neutralPrimary font-medium block">
                    Berakhir: {partner.contractEnd || '2026-12-31'}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Primary Contact */}
          <Card title="Primary Contact" subtitle="Penanggung jawab ekspedisi">
            <div className="space-y-3.5 text-xs select-none">
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-enterprise-neutralSecondary" />
                <span className="font-semibold text-enterprise-neutralPrimary">{partner.contactPerson || 'Teddy Kurniawan'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-enterprise-neutralSecondary" />
                <span className="font-mono text-enterprise-neutralPrimary">{partner.phone || '+62-21-555-8812'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-enterprise-neutralSecondary" />
                <span className="font-mono text-enterprise-neutralPrimary">{partner.email || 'teddy.k@logistics.co.id'}</span>
              </div>
            </div>
          </Card>

          {/* Performance Evaluation Notes & Compliance */}
          <Card title="Performance Evaluation Notes" subtitle="Catatan kepatuhan & mitigasi hambatan">
            <div className="space-y-4 text-xs select-none leading-relaxed">
              <div className="p-3 bg-yellow-50 border border-yellow-100 rounded text-enterprise-neutralSecondary">
                <div className="flex items-center gap-1.5 text-enterprise-warning font-semibold mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Compliance Status: {partner.status}</span>
                </div>
                <p>
                  Suhu pendingin armada rute Jawa Timur direkomendasikan dipasang sensor IoT geotagged terintegrasi guna mempertahankan SLA kargo &lt;0.5% incident rate.
                </p>
              </div>
              <div>
                <span className="block text-[10px] text-enterprise-neutralSecondary uppercase tracking-wider font-semibold mb-1">Regional Coverage Summary</span>
                <p className="text-enterprise-neutralPrimary leading-relaxed">
                  Cakupan wilayah meliputi rute strategis Jawa Barat, Banten, dan Jawa Tengah. Kapasitas muat didukung truk pendingin (Reefer Truck) & Wingbox Cargo.
                </p>
              </div>
            </div>
          </Card>

          {/* Activity Timeline */}
          <Card title="Activity Timeline" subtitle="Log operasional armada terupdate">
            <div className="space-y-3.5 relative pl-4 border-l border-brand-border text-xs -my-1">
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-brand-classic w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">Hari ini, 09:15</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Armada diberangkatkan dari Hub Jakarta</span>
                <span className="text-[10px] text-enterprise-neutralSecondary">ID Pengiriman: NDL-TRK-7718</span>
              </div>
              <div className="relative">
                <div className="absolute -left-[20.5px] top-1 bg-enterprise-success w-2.5 h-2.5 rounded-full border-2 border-white" />
                <span className="block text-[10px] text-enterprise-neutralSecondary">Kemarin, 14:30</span>
                <span className="text-enterprise-neutralPrimary font-semibold block mt-0.5">Kargo tiba tepat waktu di Hub Semarang</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default LogisticsDetail;
