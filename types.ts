
export enum EligibilityStatus {
  ELIGIBLE = 'ELIGIBLE',
  INELIGIBLE = 'INELIGIBLE',
  ON_THE_FENCE = 'ON_THE_FENCE',
  UNCLEAR = 'UNCLEAR'
}

export interface AnalysisResult {
  status: EligibilityStatus;
  reasoning: string;
  recommendations: string[];
  itemName?: string;
  estimatedCost?: string;
  isReceiptDetected: boolean;
}

export interface AnalysisState {
  isAnalyzing: boolean;
  result: AnalysisResult | null;
  error: string | null;
}
