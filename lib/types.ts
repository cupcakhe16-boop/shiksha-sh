// Role types
export type UserRole = 'DISTRICT_OFFICER' | 'BLOCK_OFFICER' | null;

// School data types
export interface School {
  id: string;
  name: string;
  blockId: string;
  districtId: string;
  class: string; // Class range: e.g., "I-V", "VI-VIII"
  type: 'Primary' | 'Secondary' | 'Combined';
  girls: number;
  boys: number;
  totalStudents: number;
  girls_sanitation: boolean;
  girls_classroom: boolean;
  anganwadi: boolean;
  mdm: boolean; // Mid-Day Meal
  teachers: number;
  femaleTeachers: number;
  infrastructure_score: number; // 0-100
  safety_score: number; // 0-100
  scholarship_girls: number;
  dbt_coverage: number; // 0-100
  rural: boolean;
  riskScore: number; // 0-100
  interventionNeeded: string[];
  aiRecommendations: string[];
  lastInspection?: string; // ISO date string
}

// Block data types
export interface Block {
  id: string;
  name: string;
  districtId: string;
  schools: School[];
  population: number;
  averageRiskScore: number;
  prioritySchools: number; // Schools with risk score > 70
}

// District data types
export interface District {
  id: string;
  name: string;
  blocks: Block[];
  state: string;
  population: number;
  metrics: DistrictMetrics;
}

export interface DistrictMetrics {
  overallRiskScore: number; // 0-100
  girlProtectionIndex: number; // 0-100
  structuralVulnerability: number; // 0-100
  teacherShortage: number; // 0-100
  infrastructureRisk: number; // 0-100
  scholarshipCoverage: number; // 0-100
  dbtAdoptionRate: number; // 0-100
  girlEnrollmentRate: number; // 0-100
  schoolsWithGirlsToilet: number;
  totalSchools: number;
  avgTeacherStudentRatio: number;
}

// Trend data for charts
export interface TrendPoint {
  month: string;
  value: number;
  target?: number;
}

// Block comparison data
export interface BlockComparisonData {
  blockId: string;
  blockName: string;
  riskScore: number;
  schoolsAtRisk: number;
  totalSchools: number;
  averageScore: number;
}

// AI Recommendation types
export interface Recommendation {
  id: string;
  schoolId: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  category: 'Infrastructure' | 'Gender-Safety' | 'Nutrition' | 'Teacher' | 'Enrollment';
  action: string;
  reasoning: string;
  estimatedImpact: string;
  assignedTo?: string;
  status?: 'Open' | 'In Progress' | 'Completed';
}

// Filter types
export interface RiskFilters {
  minRiskScore: number;
  maxRiskScore: number;
  schoolType?: 'Primary' | 'Secondary' | 'Combined' | 'All';
  priorityOnly: boolean;
  categories?: string[];
}
