export interface Supplier {
  id: string;
  name: string;
  code: string;
  contactName: string;
  email: string;
  phone: string;
  category: 'Raw Materials' | 'Packaging' | 'Logistics Services' | 'Component Parts';
  status: 'Active' | 'Under Review' | 'Suspended';
  rating: number; // 0.0 to 5.0
  onTimeDeliveryRate: number; // percentage (e.g. 98.5)
  qualityScore: number; // percentage (e.g. 95.0)
  complianceRate: number; // percentage
  riskScore: 'Low' | 'Medium' | 'High';
  address: string;
  region: string;
  performanceGrade?: 'Excellent' | 'Good' | 'Warning' | 'Critical';
  lastEvaluation?: string;
  contractStart?: string;
  contractEnd?: string;
}

export interface LogisticsPartner {
  id: string;
  name: string;
  code: string;
  vehicleCount: number;
  activeRoutes: number;
  status: 'Active' | 'Inactive' | 'Under Review';
  onTimeLogisticsRate: number; // percentage
  incidentRate: number; // percentage (e.g. 0.2)
  loadCapacityUtilization: number; // percentage
  region: string;
  serviceType?: 'Land Transport' | 'Sea Freight' | 'Air Cargo' | 'Express Delivery';
  coverageArea?: string;
  leadTimeDays?: number;
  performanceScore?: number;
  contactPerson?: string;
  phone?: string;
  email?: string;
  contractStart?: string;
  contractEnd?: string;
}

export interface KPIIndicator {
  id: string;
  name: string;
  category: 'Supplier' | 'Logistics' | 'Warehouse' | 'Operational';
  target: number;
  actual: number;
  unit: string;
  status: 'On Target' | 'Warning' | 'Critical';
  trend: 'Up' | 'Down' | 'Stable';
  lastUpdated: string;
}

export interface SCMReport {
  id: string;
  title: string;
  type: 'Performance' | 'Quality' | 'Financial' | 'Incident';
  creator: string;
  dateCreated: string;
  status: 'Draft' | 'Published';
  downloadUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Administrator' | 'SCM Director' | 'Logistics Manager' | 'Operations Analyst' | 'Guest';
  department: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
  lastLogin?: string;
}

export interface SystemSettings {
  companyName: string;
  regionalRegion: string;
  timezone: string;
  enableAlerts: boolean;
  refreshIntervalMinutes: number;
  theme: 'Dynamics Blue' | 'Fiori Teal' | 'Classic Gray';
}
