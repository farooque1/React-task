// This file has been refactored into separate modules:
// - Types: src/types/portfolio.ts
// - Utilities: src/utils/portfolioCalculations.ts
// - Data: src/data/rawNAVData.json
// - Service: src/data/portfolioService.ts

// Re-export for backward compatibility (can be removed after migration)
export { 
  getProcessedNAVData as rawNAVData,
  getPortfolioInfo as portfolioInfo 
} from './portfolioService';

export {
  calculateMonthlyReturns,
  calculateYearlyReturns,
  calculateDrawdown
} from '../utils/portfolioCalculations';

export type {
  NAVData,
  MonthlyReturn,
  YearlyReturn,
  PortfolioInfo,
  DrawdownData
} from '../types/portfolio';