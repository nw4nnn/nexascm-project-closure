import type { Supplier, LogisticsPartner, KPIIndicator, SCMReport, User, SystemSettings } from '../types';

export const mockSuppliers: Supplier[] = [
  {
    id: 'SUP-001',
    name: 'PT Sinar Abadi Sentosa',
    code: 'SAS-JKT',
    contactName: 'Budi Hartono',
    email: 'budi.h@sinarabadi.co.id',
    phone: '+62-21-555-0192',
    category: 'Raw Materials',
    status: 'Active',
    rating: 4.8,
    onTimeDeliveryRate: 98.2,
    qualityScore: 99.1,
    complianceRate: 100,
    riskScore: 'Low',
    address: 'Kawasan Industri Pulogadung Blok B3, Jakarta Timur',
    region: 'DKI Jakarta & Jawa Barat',
    performanceGrade: 'Excellent',
    lastEvaluation: '2026-06-15',
    contractStart: '2025-01-01',
    contractEnd: '2027-12-31'
  },
  {
    id: 'SUP-002',
    name: 'PT Mitra Sejahtera Abadi',
    code: 'MSA-SUB',
    contactName: 'Hendra Wijaya',
    email: 'hendra@mitrasejahtera.co.id',
    phone: '+62-31-888-4422',
    category: 'Packaging',
    status: 'Active',
    rating: 4.5,
    onTimeDeliveryRate: 96.5,
    qualityScore: 95.8,
    complianceRate: 96.0,
    riskScore: 'Low',
    address: 'Kawasan Industri Margomulyo Indah No. 18, Surabaya',
    region: 'Jawa Timur & Bali',
    performanceGrade: 'Good',
    lastEvaluation: '2026-06-20',
    contractStart: '2024-06-01',
    contractEnd: '2026-12-31'
  },
  {
    id: 'SUP-003',
    name: 'CV Berkah Jaya Mandiri',
    code: 'BJM-BDG',
    contactName: 'Yusuf Mansur',
    email: 'yusuf@berkahjaya.co.id',
    phone: '+62-22-444-2931',
    category: 'Raw Materials',
    status: 'Active',
    rating: 4.2,
    onTimeDeliveryRate: 92.4,
    qualityScore: 93.5,
    complianceRate: 94.0,
    riskScore: 'Low',
    address: 'Jl. Soekarno-Hatta No. 102, Bandung',
    region: 'DKI Jakarta & Jawa Barat',
    performanceGrade: 'Good',
    lastEvaluation: '2026-06-28',
    contractStart: '2025-03-01',
    contractEnd: '2027-03-01'
  },
  {
    id: 'SUP-004',
    name: 'PT Global Nusantara Logistik',
    code: 'GNL-MDN',
    contactName: 'Sitorus Nainggolan',
    email: 'sitorus@globalnusantara.com',
    phone: '+62-61-333-8822',
    category: 'Logistics Services',
    status: 'Under Review',
    rating: 3.9,
    onTimeDeliveryRate: 89.6,
    qualityScore: 88.4,
    complianceRate: 89.0,
    riskScore: 'Medium',
    address: 'Kawasan Industri Medan II, Medan, Sumatera Utara',
    region: 'Sumatera & Kepulauan Riau',
    performanceGrade: 'Warning',
    lastEvaluation: '2026-06-10',
    contractStart: '2024-01-01',
    contractEnd: '2026-12-31'
  },
  {
    id: 'SUP-005',
    name: 'PT Teknologi Industri Nusantara',
    code: 'TIN-TNG',
    contactName: 'Rudy Gunawan',
    email: 'rudy@teknoindustri.co.id',
    phone: '+62-21-590-7766',
    category: 'Component Parts',
    status: 'Active',
    rating: 4.4,
    onTimeDeliveryRate: 94.1,
    qualityScore: 92.5,
    complianceRate: 95.0,
    riskScore: 'Low',
    address: 'Kawasan Industri Jatake Blok C1, Tangerang',
    region: 'Jawa Barat & Banten',
    performanceGrade: 'Good',
    lastEvaluation: '2026-06-05',
    contractStart: '2025-05-15',
    contractEnd: '2028-05-15'
  },
  {
    id: 'SUP-006',
    name: 'PT Steel Indo Perkasa',
    code: 'SIP-SMG',
    contactName: 'Agus Setiawan',
    email: 'agus@steelindoperkasa.co.id',
    phone: '+62-24-777-1090',
    category: 'Component Parts',
    status: 'Suspended',
    rating: 3.2,
    onTimeDeliveryRate: 84.5,
    qualityScore: 85.0,
    complianceRate: 82.0,
    riskScore: 'High',
    address: 'Jl. Kaligawe Raya KM 5.8, Semarang, Jawa Tengah',
    region: 'Jawa Tengah & DIY',
    performanceGrade: 'Critical',
    lastEvaluation: '2026-06-12',
    contractStart: '2024-10-01',
    contractEnd: '2026-10-01'
  },
  {
    id: 'SUP-007',
    name: 'PT Nusantara Distribusi Logistik',
    code: 'NDL-JKT',
    contactName: 'Diana Putri',
    email: 'diana.p@nusantaradistribusi.co.id',
    phone: '+62-21-300-8800',
    category: 'Logistics Services',
    status: 'Active',
    rating: 4.7,
    onTimeDeliveryRate: 97.2,
    qualityScore: 98.5,
    complianceRate: 99.0,
    riskScore: 'Low',
    address: 'Jl. Gatot Subroto Kav. 38-40, Jakarta Selatan',
    region: 'DKI Jakarta & Jawa Barat',
    performanceGrade: 'Excellent',
    lastEvaluation: '2026-07-01',
    contractStart: '2023-01-01',
    contractEnd: '2029-12-31'
  }
];

export const mockLogisticsPartners: LogisticsPartner[] = [
  {
    id: 'LOG-001',
    name: 'CepatTepat Transpor',
    code: 'CTT-LOG',
    vehicleCount: 120,
    activeRoutes: 45,
    status: 'Active',
    onTimeLogisticsRate: 96.8,
    incidentRate: 0.15,
    loadCapacityUtilization: 88.4,
    region: 'Jawa & Banten',
    serviceType: 'Land Transport',
    coverageArea: 'DKI Jakarta, Jawa Barat, Jawa Tengah, Jawa Timur',
    leadTimeDays: 1.5,
    performanceScore: 96,
    contactPerson: 'Prasetyo Utomo',
    phone: '+62-21-555-0812',
    email: 'p.utomo@cepattepat.co.id',
    contractStart: '2024-01-01',
    contractEnd: '2026-12-31'
  },
  {
    id: 'LOG-002',
    name: 'Samudra Logistik Nusantara',
    code: 'SLN-SEA',
    vehicleCount: 45,
    activeRoutes: 12,
    status: 'Active',
    onTimeLogisticsRate: 91.2,
    incidentRate: 0.45,
    loadCapacityUtilization: 92.5,
    region: 'Luar Pulau Jawa',
    serviceType: 'Sea Freight',
    coverageArea: 'Sumatera, Jawa, Kalimantan, Sulawesi',
    leadTimeDays: 4.2,
    performanceScore: 91,
    contactPerson: 'Herman Susilo',
    phone: '+62-31-888-2991',
    email: 'h.susilo@samudralogistik.com',
    contractStart: '2024-06-01',
    contractEnd: '2027-06-01'
  },
  {
    id: 'LOG-003',
    name: 'Nusantara Cargo Express',
    code: 'NCE-AIR',
    vehicleCount: 15,
    activeRoutes: 28,
    status: 'Active',
    onTimeLogisticsRate: 98.5,
    incidentRate: 0.05,
    loadCapacityUtilization: 76.2,
    region: 'Seluruh Indonesia',
    serviceType: 'Air Cargo',
    coverageArea: 'Konektivitas Hub Udara Nasional',
    leadTimeDays: 1.0,
    performanceScore: 98,
    contactPerson: 'Melinda Yani',
    phone: '+62-21-300-4781',
    email: 'm.yani@nusantaracargo.co.id',
    contractStart: '2025-01-01',
    contractEnd: '2028-01-01'
  },
  {
    id: 'LOG-004',
    name: 'Borneo Distribusi Raya',
    code: 'BDR-TRK',
    vehicleCount: 65,
    activeRoutes: 18,
    status: 'Under Review',
    onTimeLogisticsRate: 85.4,
    incidentRate: 1.20,
    loadCapacityUtilization: 82.0,
    region: 'Luar Pulau Jawa',
    serviceType: 'Land Transport',
    coverageArea: 'Kalimantan Timur & Kalimantan Selatan',
    leadTimeDays: 2.8,
    performanceScore: 84,
    contactPerson: 'Bambang Irawan',
    phone: '+62-542-888-1022',
    email: 'bambang@borneodistribusi.com',
    contractStart: '2024-10-01',
    contractEnd: '2026-10-01'
  },
  {
    id: 'LOG-005',
    name: 'Celebes Trans Logistik',
    code: 'CTL-MKS',
    vehicleCount: 40,
    activeRoutes: 15,
    status: 'Active',
    onTimeLogisticsRate: 93.0,
    incidentRate: 0.30,
    loadCapacityUtilization: 85.0,
    region: 'Luar Pulau Jawa',
    serviceType: 'Express Delivery',
    coverageArea: 'Sulawesi Selatan & Sulawesi Tengah',
    leadTimeDays: 2.1,
    performanceScore: 93,
    contactPerson: 'Fajar Makassar',
    phone: '+62-411-999-3011',
    email: 'f.makassar@celebestrans.co.id',
    contractStart: '2024-03-15',
    contractEnd: '2027-03-15'
  }
];

export const mockKpiIndicators: KPIIndicator[] = [
  {
    id: 'KPI-001',
    name: 'Rata-rata On-Time Delivery Supplier',
    category: 'Supplier',
    target: 95.0,
    actual: 93.6,
    unit: '%',
    status: 'Warning',
    trend: 'Stable',
    lastUpdated: '2026-07-03'
  },
  {
    id: 'KPI-002',
    name: 'Skor Kualitas Material (Defect Rate)',
    category: 'Supplier',
    target: 98.0,
    actual: 98.4,
    unit: '%',
    status: 'On Target',
    trend: 'Up',
    lastUpdated: '2026-07-03'
  },
  {
    id: 'KPI-003',
    name: 'Ketepatan Waktu Pengiriman Logistik',
    category: 'Logistics',
    target: 96.0,
    actual: 94.9,
    unit: '%',
    status: 'Warning',
    trend: 'Down',
    lastUpdated: '2026-07-03'
  },
  {
    id: 'KPI-004',
    name: 'Rasio Utilitas Kapasitas Angkut',
    category: 'Logistics',
    target: 85.0,
    actual: 86.9,
    unit: '%',
    status: 'On Target',
    trend: 'Up',
    lastUpdated: '2026-07-02'
  },
  {
    id: 'KPI-005',
    name: 'Tingkat Kejadian Insiden Logistik',
    category: 'Logistics',
    target: 0.5,
    actual: 0.43,
    unit: '%',
    status: 'On Target',
    trend: 'Down',
    lastUpdated: '2026-07-03'
  },
  {
    id: 'KPI-006',
    name: 'Rata-rata Waktu Bongkar Muat (Lead Time)',
    category: 'Operational',
    target: 120,
    actual: 145,
    unit: 'Menit',
    status: 'Critical',
    trend: 'Up',
    lastUpdated: '2026-07-03'
  }
];

export const mockReports: SCMReport[] = [
  {
    id: 'REP-2026-001',
    title: 'Analisis Kinerja Supplier Kuartal II - 2026',
    type: 'Performance',
    creator: 'Pratiwi Kusuma',
    dateCreated: '2026-07-01',
    status: 'Published',
    downloadUrl: '#'
  },
  {
    id: 'REP-2026-002',
    title: 'Evaluasi Mitra Logistik Regional Jawa & Sumatera',
    type: 'Performance',
    creator: 'Adi Haryono',
    dateCreated: '2026-06-28',
    status: 'Published',
    downloadUrl: '#'
  },
  {
    id: 'REP-2026-003',
    title: 'Laporan Audit Kepatuhan & Standar Mutu Q2',
    type: 'Quality',
    creator: 'Pratiwi Kusuma',
    dateCreated: '2026-06-15',
    status: 'Published',
    downloadUrl: '#'
  },
  {
    id: 'REP-2026-004',
    title: 'Analisis Dampak Biaya Keterlambatan Rantai Pasok',
    type: 'Financial',
    creator: 'Sarah Amelia',
    dateCreated: '2026-07-03',
    status: 'Draft',
    downloadUrl: '#'
  }
];

export const mockUsers: User[] = [
  {
    id: 'USR-001',
    name: 'Pratiwi Kusuma',
    email: 'pratiwi.k@nusantaradistribusi.co.id',
    role: 'SCM Director',
    department: 'Supply Chain Management',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    lastLogin: '2026-07-03 08:32'
  },
  {
    id: 'USR-002',
    name: 'Adi Haryono',
    email: 'adi.h@nusantaradistribusi.co.id',
    role: 'Logistics Manager',
    department: 'Logistics & Distribution',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    lastLogin: '2026-07-03 09:15'
  },
  {
    id: 'USR-003',
    name: 'Sarah Amelia',
    email: 'sarah.a@nusantaradistribusi.co.id',
    role: 'Operations Analyst',
    department: 'Performance Analysis',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    lastLogin: '2026-07-03 10:04'
  },
  {
    id: 'USR-004',
    name: 'Eko Wahyudi',
    email: 'eko.w@nusantaradistribusi.co.id',
    role: 'Administrator',
    department: 'IT Support',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    lastLogin: '2026-07-02 17:50'
  },
  {
    id: 'USR-005',
    name: 'Diana Putri',
    email: 'diana.p@nusantaradistribusi.co.id',
    role: 'Guest',
    department: 'Internal Audit',
    status: 'Inactive',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    lastLogin: '2026-06-12 14:20'
  },
  {
    id: 'USR-006',
    name: 'Rian Hidayat',
    email: 'rian.h@nusantaradistribusi.co.id',
    role: 'Operations Analyst',
    department: 'Logistics Operations',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    lastLogin: '2026-07-03 11:24'
  },
  {
    id: 'USR-007',
    name: 'Joko Susilo',
    email: 'joko.s@nusantaradistribusi.co.id',
    role: 'Guest',
    department: 'Regional Audit',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    lastLogin: '2026-07-01 10:15'
  },
  {
    id: 'USR-008',
    name: 'Hendra Wijaya',
    email: 'hendra.w@nusantaradistribusi.co.id',
    role: 'Guest',
    department: 'Supplier Quality',
    status: 'Inactive',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    lastLogin: '2026-06-25 15:45'
  }
];

export const defaultSystemSettings: SystemSettings = {
  companyName: 'PT Nusantara Distribusi Logistik',
  regionalRegion: 'Asia Tenggara - Region Indonesia',
  timezone: 'Asia/Jakarta (WIB) - GMT+7',
  enableAlerts: true,
  refreshIntervalMinutes: 5,
  theme: 'Dynamics Blue'
};

export const currentUser: User = mockUsers[0]; // SCM Director

// Executive Dashboard Datasets
export const executiveMetrics = {
  totalSuppliers: 128,
  activeSuppliers: 120,
  logisticsPartners: 32,
  overallKpi: 91.4,
  onTimeDelivery: 93.2,
  avgLeadTime: 2.3, // Days
};

export interface MonthlyKpiPoint {
  month: string;
  kpi: number;
}

export const monthlyKpiTrend: MonthlyKpiPoint[] = [
  { month: 'Jan', kpi: 88.5 },
  { month: 'Feb', kpi: 89.2 },
  { month: 'Mar', kpi: 90.1 },
  { month: 'Apr', kpi: 91.0 },
  { month: 'May', kpi: 90.5 },
  { month: 'Jun', kpi: 91.4 },
];

export interface CategoryPerformance {
  category: string;
  performance: number;
}

export const supplierCategoryPerformance: CategoryPerformance[] = [
  { category: 'Raw Materials', performance: 94.2 },
  { category: 'Packaging', performance: 95.8 },
  { category: 'Logistics', performance: 89.6 },
  { category: 'Component Parts', performance: 91.1 },
];

export interface RegionalShare {
  region: string;
  percentage: number;
  count: number;
}

export const regionalDistribution: RegionalShare[] = [
  { region: 'DKI Jakarta & Jawa Barat', percentage: 42, count: 54 },
  { region: 'Jawa Timur & Bali', percentage: 25, count: 32 },
  { region: 'Jawa Tengah & DIY', percentage: 15, count: 19 },
  { region: 'Sumatera & Riau', percentage: 12, count: 15 },
  { region: 'Kalimantan & Sulawesi', percentage: 6, count: 8 },
];

export interface RecentActivity {
  id: string;
  description: string;
  time: string;
  user: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export const recentActivities: RecentActivity[] = [
  {
    id: 'ACT-001',
    description: 'Audit Kepatuhan PT Kemas Indah Makmur selesai dilaksanakan',
    time: '10 Menit Lalu',
    user: 'Pratiwi Kusuma',
    type: 'success'
  },
  {
    id: 'ACT-002',
    description: 'Pengiriman bahan baku oleh PT Sinar Abadi Sentosa tiba tepat waktu di Hub Jakarta',
    time: '1 Jam Lalu',
    user: 'Adi Haryono',
    type: 'info'
  },
  {
    id: 'ACT-003',
    description: 'Mitra logistik CepatTepat Transpor menambah 5 unit armada truk regional',
    time: '3 Jam Lalu',
    user: 'Adi Haryono',
    type: 'success'
  },
  {
    id: 'ACT-004',
    description: 'Target KPI Bulanan diperbarui oleh SCM Director Pratiwi Kusuma',
    time: '5 Jam Lalu',
    user: 'Pratiwi Kusuma',
    type: 'info'
  },
  {
    id: 'ACT-005',
    description: 'Laporan Kinerja Supplier Kuartal II diterbitkan di sistem',
    time: '1 Hari Lalu',
    user: 'Sarah Amelia',
    type: 'info'
  }
];

export interface CriticalAlert {
  id: string;
  message: string;
  category: string;
  severity: 'warning' | 'critical' | 'info';
  time: string;
}

export const criticalAlerts: CriticalAlert[] = [
  {
    id: 'ALT-001',
    message: 'Ketepatan waktu CepatTepat Transpor turun di bawah target region (93.2%)',
    category: 'Logistik',
    severity: 'warning',
    time: 'Baru Saja'
  },
  {
    id: 'ALT-002',
    message: 'Keterlambatan pengiriman CV Tani Maju Bersama melebihi 24 jam',
    category: 'Supplier',
    severity: 'critical',
    time: '2 Jam Lalu'
  },
  {
    id: 'ALT-003',
    message: 'Lead time bongkar muat Hub Surabaya meningkat ke 145 menit',
    category: 'Operasional',
    severity: 'critical',
    time: '4 Jam Lalu'
  },
  {
    id: 'ALT-004',
    message: 'Kontrak PT Steel Indo Perkasa memasuki masa tenggang peninjauan ulang',
    category: 'Kepatuhan',
    severity: 'info',
    time: '5 Jam Lalu'
  }
];
