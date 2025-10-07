import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { getProcessedNAVData, getPortfolioInfo } from '../data/portfolioService';
import { 
  calculateMonthlyReturns, 
  calculateYearlyReturns, 
  calculateDrawdown,
  formatPercentage,
  getCellClass,
  prepareChartData
} from '../utils/portfolioCalculations';
// These components will be used later when integrating the dashboard
// import Dashboard from './Dashboard';
// import DataTable from './DataTable';
import './Portfolio.css';

const Portfolio: React.FC = () => {
  // Load data
  const navData = useMemo(() => getProcessedNAVData(), []);
  const portfolioInfo = useMemo(() => getPortfolioInfo(), []);
  
  // Calculate all required statistics
  const monthlyReturns = useMemo(() => calculateMonthlyReturns(navData), [navData]);
  const yearlyReturns = useMemo(() => calculateYearlyReturns(monthlyReturns), [monthlyReturns]);
  const drawdownData = useMemo(() => calculateDrawdown(navData), [navData]);
  
  // Prepare chart data
  const chartData = useMemo(() => {
    return prepareChartData(navData, drawdownData);
  }, [navData, drawdownData]);



  return (
    <div className="portfolio-container">
      <div className="portfolio-content">
        <h1 className="page-title">Trailing Returns</h1>

        {/* Portfolio Info */}
        <div className="portfolio-info">
          <h2>{portfolioInfo.name}</h2>
          <p>From {portfolioInfo.startDate} to {portfolioInfo.endDate}</p>
          <p>Current NAV: ₹{portfolioInfo.currentNAV}</p>
        </div>

        {/* Returns Table */}
        <div className="returns-section">
          <h3>Monthly Returns</h3>
          <div className="table-container">
            <table className="returns-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>YTD</th>
                  <th>1D</th>
                  <th>1W</th>
                  <th>1M</th>
                  <th>3M</th>
                  <th>6M</th>
                  <th>1Y</th>
                  <th>3Y</th>
                  <th>5Y</th>
                  <th>DD</th>
                  <th>MAXDD</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Focused</td>
                  <td className="negative">-1.7%</td>
                  <td className="positive">0.1%</td>
                  <td className="positive">2.9%</td>
                  <td className="positive">7.6%</td>
                  <td className="positive">2.2%</td>
                  <td className="positive">10.1%</td>
                  <td className="positive">43.5%</td>
                  <td className="positive">23.9%</td>
                  <td className="positive">25.5%</td>
                  <td className="negative">-2.8%</td>
                  <td>-</td>
                </tr>
                <tr>
                  <td>NIFTY50</td>
                  <td className="positive">3.1%</td>
                  <td className="positive">1.2%</td>
                  <td className="positive">1.4%</td>
                  <td className="positive">4.4%</td>
                  <td className="positive">16.2%</td>
                  <td className="positive">26.2%</td>
                  <td className="positive">16.0%</td>
                  <td className="positive">14.5%</td>
                  <td className="negative">-1.5%</td>
                  <td className="negative">-38.4%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note">Note: Returns above 1 year are annualized</p>
        </div>

        {/* Yearly Returns Breakdown */}
        <div className="yearly-returns-section">
          <h3>Year-wise Monthly Returns</h3>
          <div className="table-container">
            <table className="yearly-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Jan</th>
                  <th>Feb</th>
                  <th>Mar</th>
                  <th>Apr</th>
                  <th>May</th>
                  <th>Jun</th>
                  <th>Jul</th>
                  <th>Aug</th>
                  <th>Sep</th>
                  <th>Oct</th>
                  <th>Nov</th>
                  <th>Dec</th>
                  <th>YTD</th>
                </tr>
              </thead>
              <tbody>
                {yearlyReturns.map((year) => (
                  <tr key={year.year}>
                    <td className="year-cell">{year.year}</td>
                    <td className={getCellClass(year.jan)}>{formatPercentage(year.jan)}</td>
                    <td className={getCellClass(year.feb)}>{formatPercentage(year.feb)}</td>
                    <td className={getCellClass(year.mar)}>{formatPercentage(year.mar)}</td>
                    <td className={getCellClass(year.apr)}>{formatPercentage(year.apr)}</td>
                    <td className={getCellClass(year.may)}>{formatPercentage(year.may)}</td>
                    <td className={getCellClass(year.jun)}>{formatPercentage(year.jun)}</td>
                    <td className={getCellClass(year.jul)}>{formatPercentage(year.jul)}</td>
                    <td className={getCellClass(year.aug)}>{formatPercentage(year.aug)}</td>
                    <td className={getCellClass(year.sep)}>{formatPercentage(year.sep)}</td>
                    <td className={getCellClass(year.oct)}>{formatPercentage(year.oct)}</td>
                    <td className={getCellClass(year.nov)}>{formatPercentage(year.nov)}</td>
                    <td className={getCellClass(year.dec)}>{formatPercentage(year.dec)}</td>
                    <td className={`ytd-cell ${getCellClass(year.ytd)}`}>{formatPercentage(year.ytd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Equity Curve */}
        <div className="chart-section">
          <h3>Equity curve</h3>
          <div className="chart-controls">
            <span>Live since 2019-01-01</span>
            <span>🔄 Reset</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                  dataKey="date" 
                  stroke="#666"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#666"
                  tick={{ fontSize: 12 }}
                  domain={['auto', 'auto']}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                  formatter={(value: number | string, name: string) => [
                    `₹${Number(value).toFixed(2)}`,
                    name === 'nav' ? 'NAV' : name
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="nav" 
                  stroke="#48bb78" 
                  strokeWidth={2}
                  dot={false}
                  name="Portfolio NAV"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Drawdown Chart */}
          <h3>Drawdown</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                  dataKey="date" 
                  stroke="#666"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#666"
                  tick={{ fontSize: 12 }}
                  domain={['auto', 0]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                  formatter={(value: number | string) => [`${Number(value).toFixed(2)}%`, 'Drawdown']}
                />
                <Area 
                  type="monotone" 
                  dataKey="drawdown" 
                  stroke="#ff6b6b" 
                  fill="#ffe0e0"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;