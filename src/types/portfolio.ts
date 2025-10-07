// Type definitions for portfolio data
export interface NAVData {
  date: string;
  nav: number;
  formattedDate: Date;
}

export interface MonthlyReturn {
  month: string;
  year: number;
  return: number;
}

export interface YearlyReturn {
  year: number;
  jan: number | null;
  feb: number | null;
  mar: number | null;
  apr: number | null;
  may: number | null;
  jun: number | null;
  jul: number | null;
  aug: number | null;
  sep: number | null;
  oct: number | null;
  nov: number | null;
  dec: number | null;
  ytd: number;
}

export interface PortfolioInfo {
  name: string;
  startDate: string;
  endDate: string;
  currentNAV: number;
  currency: string;
}

export interface DrawdownData {
  date: string;
  formattedDate: Date;
  nav: number;
  drawdown: number;
}