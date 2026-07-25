export type FindingSeverity =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

export interface Finding {
  id: string;
  title: string;
  severity: FindingSeverity;
  category: string;
  impact: string;
  evidence: string;
  recommendation: string;
  confidence: number;
}

export interface ReviewReport {
  projectGoal: string;
  overallScore: number;
  summary: string;
  findings: Finding[];
}