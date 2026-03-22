/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type RiskLevel = 'Healthy' | 'Moderate' | 'Distressed';

export interface Company {
  id: string;
  ticker: string;
  name: string;
  sector: string;
  year: number;
  riskScore: number; // 0 to 100
  status: RiskLevel;
  probability: number; // 0 to 1
  financials: {
    currentRatio: number;
    debtToEquity: number;
    returnOnEquity: number;
    netProfitMargin: number;
    assetTurnover: number;
  };
  historicalScores: {
    year: number;
    score: number;
  }[];
  featureImportance: {
    feature: string;
    contribution: number; // positive or negative
  }[];
}

export interface DashboardStats {
  totalCompanies: number;
  distressedCount: number;
  healthyCount: number;
  averageRiskScore: number;
  trend: number; // percentage change
}
