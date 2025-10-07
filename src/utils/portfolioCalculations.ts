import type { NAVData, MonthlyReturn, YearlyReturn, DrawdownData } from '../types/portfolio';

/**
 * Converts raw NAV data to structured NAVData format
 */
export const transformRawNAVData = (rawData: { date: string; nav: number }[]): NAVData[] => {
  return rawData.map(item => ({
    date: item.date,
    nav: item.nav,
    formattedDate: new Date(convertDateFormat(item.date))
  }));
};

/**
 * Converts DD-MM-YYYY format to YYYY-MM-DD format for Date constructor
 */
export const convertDateFormat = (dateString: string): string => {
  const [day, month, year] = dateString.split('-');
  return `${year}-${month}-${day}`;
};

/**
 * Calculates monthly returns from NAV data
 */
export const calculateMonthlyReturns = (data: NAVData[]): MonthlyReturn[] => {
  const sortedData = [...data].sort((a, b) => a.formattedDate.getTime() - b.formattedDate.getTime());
  const monthlyReturns: MonthlyReturn[] = [];
  
  const monthlyLastValues: { [key: string]: number } = {};
  
  // Get the last NAV value for each month
  sortedData.forEach(item => {
    const monthKey = `${item.formattedDate.getFullYear()}-${item.formattedDate.getMonth()}`;
    monthlyLastValues[monthKey] = item.nav;
  });
  
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  Object.keys(monthlyLastValues).forEach((monthKey, index) => {
    if (index > 0) {
      const [year, month] = monthKey.split('-');
      const currentValue = monthlyLastValues[monthKey];
      const previousKey = Object.keys(monthlyLastValues)[index - 1];
      const previousValue = monthlyLastValues[previousKey];
      
      const returnValue = ((currentValue - previousValue) / previousValue) * 100;
      
      monthlyReturns.push({
        month: monthNames[parseInt(month)],
        year: parseInt(year),
        return: Number(returnValue.toFixed(2))
      });
    }
  });
  
  return monthlyReturns;
};

/**
 * Calculates yearly returns breakdown by month
 */
export const calculateYearlyReturns = (monthlyReturns: MonthlyReturn[]): YearlyReturn[] => {
  const yearlyData: { [year: number]: YearlyReturn } = {};
  
  monthlyReturns.forEach(({ month, year, return: returnValue }) => {
    if (!yearlyData[year]) {
      yearlyData[year] = {
        year,
        jan: null, feb: null, mar: null, apr: null,
        may: null, jun: null, jul: null, aug: null,
        sep: null, oct: null, nov: null, dec: null,
        ytd: 0
      };
    }
    
    const monthMap: { [key: string]: keyof YearlyReturn } = {
      'Jan': 'jan', 'Feb': 'feb', 'Mar': 'mar', 'Apr': 'apr',
      'May': 'may', 'Jun': 'jun', 'Jul': 'jul', 'Aug': 'aug',
      'Sep': 'sep', 'Oct': 'oct', 'Nov': 'nov', 'Dec': 'dec'
    };
    
    const monthKey = monthMap[month];
    if (monthKey && monthKey !== 'year' && monthKey !== 'ytd') {
      yearlyData[year][monthKey] = returnValue;
    }
  });
  
  // Calculate YTD for each year
  Object.values(yearlyData).forEach(yearData => {
    const returns = [
      yearData.jan, yearData.feb, yearData.mar, yearData.apr,
      yearData.may, yearData.jun, yearData.jul, yearData.aug,
      yearData.sep, yearData.oct, yearData.nov, yearData.dec
    ].filter(val => val !== null) as number[];
    
    // Calculate compound return for YTD
    const compoundReturn = returns.reduce((acc, ret) => acc * (1 + ret / 100), 1) - 1;
    yearData.ytd = Number((compoundReturn * 100).toFixed(2));
  });
  
  return Object.values(yearlyData).sort((a, b) => b.year - a.year);
};

/**
 * Calculates drawdown from peak for each data point
 */
export const calculateDrawdown = (data: NAVData[]): DrawdownData[] => {
  const sortedData = [...data].sort((a, b) => a.formattedDate.getTime() - b.formattedDate.getTime());
  let peak = sortedData[0].nav;
  
  return sortedData.map(item => {
    if (item.nav > peak) {
      peak = item.nav;
    }
    const drawdown = ((item.nav - peak) / peak) * 100;
    return {
      date: item.date,
      formattedDate: item.formattedDate,
      nav: item.nav,
      drawdown: Number(drawdown.toFixed(2))
    };
  });
};

/**
 * Formats percentage values for display
 */
export const formatPercentage = (value: number | null): string => {
  if (value === null) return '-';
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
};

/**
 * Gets CSS class name based on positive/negative value
 */
export const getCellClass = (value: number | null): string => {
  if (value === null) return '';
  return value >= 0 ? 'positive' : 'negative';
};

/**
 * Prepares chart data for visualization
 */
export const prepareChartData = (navData: NAVData[], drawdownData: DrawdownData[]) => {
  const sortedData = [...navData].sort((a, b) => a.formattedDate.getTime() - b.formattedDate.getTime());
  
  return sortedData.map((item, index) => ({
    date: item.formattedDate.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    nav: item.nav,
    drawdown: drawdownData[index]?.drawdown || 0,
    formattedDate: item.formattedDate
  }));
};