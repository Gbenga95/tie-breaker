export type AnalysisType = 'pros-cons' | 'comparison' | 'swot';

export interface ProsConsData {
  pros: string[];
  cons: string[];
  summary: string;
}

export interface ComparisonTableData {
  headers: string[];
  rows: {
    feature: string;
    [option: string]: string;
  }[];
  summary: string;
}

export interface SWOTData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  summary: string;
}

export interface DecisionAnalysis {
  title: string;
  type: AnalysisType;
  data: ProsConsData | ComparisonTableData | SWOTData;
}
