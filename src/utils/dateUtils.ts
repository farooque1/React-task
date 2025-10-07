import type { NAVData } from '../types/portfolio';

/**
 * Date utility functions for portfolio data
 */

/**
 * Formats date for display in various formats
 */
export const formatDate = (date: Date, format: 'short' | 'medium' | 'long' = 'medium'): string => {
  const optionsMap = {
    short: { month: 'short', day: 'numeric' } as Intl.DateTimeFormatOptions,
    medium: { month: 'short', day: 'numeric', year: 'numeric' } as Intl.DateTimeFormatOptions,
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' } as Intl.DateTimeFormatOptions
  };
  
  return date.toLocaleDateString('en-US', optionsMap[format]);
};

/**
 * Gets date range from NAV data
 */
export const getDateRange = (data: NAVData[]): { start: Date; end: Date } => {
  const sortedData = [...data].sort((a, b) => a.formattedDate.getTime() - b.formattedDate.getTime());
  return {
    start: sortedData[0].formattedDate,
    end: sortedData[sortedData.length - 1].formattedDate
  };
};

/**
 * Filters NAV data by date range
 */
export const filterByDateRange = (data: NAVData[], startDate: Date, endDate: Date): NAVData[] => {
  return data.filter(item => 
    item.formattedDate >= startDate && item.formattedDate <= endDate
  );
};

/**
 * Groups NAV data by year
 */
export const groupByYear = (data: NAVData[]): { [year: number]: NAVData[] } => {
  return data.reduce((acc, item) => {
    const year = item.formattedDate.getFullYear();
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(item);
    return acc;
  }, {} as { [year: number]: NAVData[] });
};