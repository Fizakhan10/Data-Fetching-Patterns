import { useEffect } from 'react';
import useStore from '../store/useStore';
import { DashboardSkeleton } from './SkeletonLoader';
import { DashboardEmptyState } from './EmptyState';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  // Get state and actions from Zustand store
  const {
    dashboardData,
    dashboardLoading,
    dashboardError,
    dashboardFilters,
    setDashboardFilters,
    fetchDashboardData
  } = useStore();

  // Fetch data on mount and when filters change
  useEffect(() => {
    fetchDashboardData();
  }, [dashboardFilters.dateRange, dashboardFilters.category]);

  // Colors for charts
  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];

  // Show skeleton while loading
  if (dashboardLoading) {
    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-content">
            <h1>Analytics Dashboard</h1>
            <p>Loading your data...</p>
          </div>
        </header>
        <DashboardSkeleton />
      </div>
    );
  }

  // Show error state
  if (dashboardError) {
    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-content">
            <h1>Analytics Dashboard</h1>
            <p>Real-time data visualization and insights</p>
          </div>
        </header>
        <div className="dashboard-error">
          <DashboardEmptyState onRetry={fetchDashboardData} />
        </div>
      </div>
    );
  }

  // Show empty state if no data
  if (!dashboardData) {
    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-content">
            <h1>Analytics Dashboard</h1>
            <p>Real-time data visualization and insights</p>
          </div>
        </header>
        <DashboardEmptyState onRetry={fetchDashboardData} />
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Analytics Dashboard</h1>
          <p>Real-time data visualization and insights</p>
        </div>
        
        {/* Filters */}
        <div className="dashboard-filters">
          <div className="filter-group">
            <label htmlFor="date-range">Date Range</label>
            <select
              id="date-range"
              value={dashboardFilters.dateRange}
              onChange={(e) => setDashboardFilters({ dateRange: e.target.value })}
              className="filter-select"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={dashboardFilters.category}
              onChange={(e) => setDashboardFilters({ category: e.target.value })}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              <option value="sales">Sales</option>
              <option value="marketing">Marketing</option>
              <option value="support">Support</option>
              <option value="development">Development</option>
            </select>
          </div>
        </div>
      </header>

      {/* Stat Cards */}
      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#667eea' }}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-label="Revenue icon">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Total Revenue</h3>
            <p className="stat-value">${dashboardData.stats.totalRevenue.toLocaleString()}</p>
            <span className="stat-change positive">
              +{dashboardData.stats.revenueChange}% from last period
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#764ba2' }}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-label="Users icon">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Total Users</h3>
            <p className="stat-value">{dashboardData.stats.totalUsers.toLocaleString()}</p>
            <span className="stat-change positive">
              +{dashboardData.stats.userChange}% new users
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f093fb' }}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-label="Conversion icon">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Conversion Rate</h3>
            <p className="stat-value">{dashboardData.stats.conversionRate}%</p>
            <span className="stat-change positive">
              +{dashboardData.stats.conversionChange}% improvement
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#4facfe' }}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-label="Order value icon">
              <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Avg Order Value</h3>
            <p className="stat-value">${dashboardData.stats.avgOrderValue}</p>
            <span className="stat-change negative">
              -{dashboardData.stats.orderValueChange}% decrease
            </span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Line Chart - Revenue Trend */}
        <div className="chart-card">
          <div className="chart-header">
            <h2>Revenue Trend</h2>
            <p>Daily revenue over selected period</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboardData.revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#718096" />
              <YAxis stroke="#718096" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#667eea" 
                strokeWidth={3}
                dot={{ fill: '#667eea', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart - Category Performance */}
        <div className="chart-card">
          <div className="chart-header">
            <h2>Category Performance</h2>
            <p>Sales by category</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardData.categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" stroke="#718096" />
              <YAxis stroke="#718096" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="sales" fill="#764ba2" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Traffic Sources */}
        <div className="chart-card">
          <div className="chart-header">
            <h2>Traffic Sources</h2>
            <p>Visitor distribution by source</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboardData.trafficData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {dashboardData.trafficData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart - User Growth */}
        <div className="chart-card">
          <div className="chart-header">
            <h2>User Growth</h2>
            <p>New vs returning users</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboardData.userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#718096" />
              <YAxis stroke="#718096" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="newUsers" 
                stroke="#43e97b" 
                strokeWidth={2}
                name="New Users"
              />
              <Line 
                type="monotone" 
                dataKey="returningUsers" 
                stroke="#4facfe" 
                strokeWidth={2}
                name="Returning Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer Info */}
      <div className="dashboard-footer">
        <p>
          Last updated: {new Date(dashboardData.lastUpdated).toLocaleString()} | 
          Showing data for: <strong>{dashboardFilters.dateRange === '7days' ? 'Last 7 Days' : 
            dashboardFilters.dateRange === '30days' ? 'Last 30 Days' : 
            dashboardFilters.dateRange === '90days' ? 'Last 90 Days' : 'This Year'}</strong>
          {dashboardFilters.category !== 'all' && ` | Category: ${dashboardFilters.category}`}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
