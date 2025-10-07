import rawNAVDataJson from './rawNAVData.json';
import type { NAVData, PortfolioInfo } from '../types/portfolio';
import { transformRawNAVData } from '../utils/portfolioCalculations';

/**
 * Portfolio information
 */
export const portfolioInfo: PortfolioInfo = {
  name: "Quant Active Fund Gr",
  startDate: "24-05-2015",
  endDate: "24-04-2024",
  currentNAV: 658.122,
  currency: "Rs"
};

/**
 * Load and transform raw NAV data
 */
export const getProcessedNAVData = (): NAVData[] => {
  return transformRawNAVData(rawNAVDataJson);
};

/**
 * Get portfolio information
 */
export const getPortfolioInfo = (): PortfolioInfo => {
  return portfolioInfo;
};