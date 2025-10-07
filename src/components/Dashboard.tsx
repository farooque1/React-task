import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import './Dashboard.css';

interface DashboardProps {
  data: any[];
  title: string;
  description?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ data, title, description }) => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">{title}</h1>
        {description && <p className="dashboard-description">{description}</p>}
      </div>
      
      <div className="dashboard-card">
        <div className="card-header">
          <h2>Performance Overview</h2>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="nav" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Key Statistics</h2>
          </div>
          <div className="card-content">
            <div className="stat-grid">
              <div className="stat-item">
                <h3>Latest NAV</h3>
                <p className="stat-value">{data.length > 0 ? data[0].nav.toFixed(2) : 'N/A'}</p>
              </div>
              <div className="stat-item">
                <h3>Start Date</h3>
                <p className="stat-value">{data.length > 0 ? data[data.length - 1].date : 'N/A'}</p>
              </div>
              <div className="stat-item">
                <h3>End Date</h3>
                <p className="stat-value">{data.length > 0 ? data[0].date : 'N/A'}</p>
              </div>
              <div className="stat-item">
                <h3>Growth</h3>
                <p className="stat-value positive">
                  {data.length > 0 ? (
                    ((data[0].nav - data[data.length - 1].nav) / data[data.length - 1].nav * 100).toFixed(2) + '%'
                  ) : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Recent Activity</h2>
          </div>
          <div className="card-content">
            <div className="activity-list">
              {data.slice(0, 5).map((item, index) => (
                <div className="activity-item" key={index}>
                  <div className="activity-date">{item.date}</div>
                  <div className="activity-value">NAV: {item.nav.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;