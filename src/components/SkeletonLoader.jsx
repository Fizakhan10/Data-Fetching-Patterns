import './SkeletonLoader.css';

// Skeleton for stat cards
export const StatCardSkeleton = () => (
  <div className="stat-card skeleton-card">
    <div className="skeleton skeleton-icon"></div>
    <div className="skeleton-info">
      <div className="skeleton skeleton-text skeleton-text-sm"></div>
      <div className="skeleton skeleton-text skeleton-text-lg"></div>
      <div className="skeleton skeleton-text skeleton-text-xs"></div>
    </div>
  </div>
);

// Skeleton for charts
export const ChartSkeleton = () => (
  <div className="chart-card skeleton-card">
    <div className="chart-header">
      <div className="skeleton skeleton-text skeleton-text-md"></div>
      <div className="skeleton skeleton-text skeleton-text-sm"></div>
    </div>
    <div className="skeleton-chart">
      <div className="skeleton-bars">
        <div className="skeleton-bar" style={{ height: '60%' }}></div>
        <div className="skeleton-bar" style={{ height: '80%' }}></div>
        <div className="skeleton-bar" style={{ height: '45%' }}></div>
        <div className="skeleton-bar" style={{ height: '90%' }}></div>
        <div className="skeleton-bar" style={{ height: '70%' }}></div>
      </div>
    </div>
  </div>
);

// Skeleton for dashboard
export const DashboardSkeleton = () => (
  <div className="dashboard-skeleton">
    <div className="stat-cards">
      <StatCardSkeleton />
      <StatCardSkeleton />
      <StatCardSkeleton />
      <StatCardSkeleton />
    </div>
    <div className="charts-grid">
      <ChartSkeleton />
      <ChartSkeleton />
      <ChartSkeleton />
      <ChartSkeleton />
    </div>
  </div>
);

// Skeleton for file upload
export const FileUploadSkeleton = () => (
  <div className="file-upload-skeleton">
    <div className="skeleton skeleton-upload-zone"></div>
    <div className="skeleton skeleton-text skeleton-text-md"></div>
  </div>
);

// Skeleton for upload in progress
export const UploadSkeleton = () => (
  <div className="upload-skeleton">
    <div className="skeleton skeleton-upload-preview"></div>
    <div className="skeleton skeleton-text skeleton-text-sm"></div>
    <div className="skeleton skeleton-progress-bar"></div>
  </div>
);
