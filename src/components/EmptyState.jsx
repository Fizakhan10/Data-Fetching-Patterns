import './EmptyState.css';

// Empty state for dashboard with no data
export const DashboardEmptyState = ({ onRetry }) => (
  <div className="empty-state">
    <div className="empty-state-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    </div>
    <h3>No Dashboard Data Available</h3>
    <p>We couldn't load any data for your dashboard. This might be because:</p>
    <ul className="empty-state-reasons">
      <li>The selected date range has no data</li>
      <li>The category filter excludes all results</li>
      <li>There's a temporary connection issue</li>
    </ul>
    {onRetry && (
      <button className="btn btn-primary" onClick={onRetry}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="20" height="20">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Retry Loading Data
      </button>
    )}
  </div>
);

// Empty state for file uploads
export const FileUploadEmptyState = () => (
  <div className="empty-state empty-state-small">
    <div className="empty-state-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    </div>
    <h3>No Files Uploaded Yet</h3>
    <p>Upload your first image to get started</p>
    <div className="empty-state-tips">
      <p><strong>Supported formats:</strong> JPEG, PNG, GIF, WebP</p>
      <p><strong>Max size:</strong> 5MB</p>
    </div>
  </div>
);

// Empty state for uploaded files list
export const UploadedFilesEmptyState = () => (
  <div className="empty-state empty-state-compact">
    <svg className="empty-icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
    <p className="empty-text-small">No uploaded files to display</p>
  </div>
);

// Empty state for upload component
export const UploadEmptyState = () => (
  <div className="empty-state empty-state-small">
    <div className="empty-state-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    </div>
    <h3>Ready to Upload</h3>
    <p>Choose a file or drag and drop to get started</p>
  </div>
);


// Empty state for search results
export const SearchEmptyState = ({ searchTerm }) => (
  <div className="empty-state">
    <div className="empty-state-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
    <h3>No Results Found</h3>
    <p>We couldn't find any results for "<strong>{searchTerm}</strong>"</p>
    <div className="empty-state-suggestions">
      <p>Try:</p>
      <ul>
        <li>Checking your spelling</li>
        <li>Using different keywords</li>
        <li>Removing filters</li>
      </ul>
    </div>
  </div>
);

// Generic empty state component
export const EmptyState = ({ 
  icon, 
  title, 
  description, 
  action, 
  actionLabel 
}) => (
  <div className="empty-state">
    {icon && <div className="empty-state-icon">{icon}</div>}
    <h3>{title}</h3>
    {description && <p>{description}</p>}
    {action && actionLabel && (
      <button className="btn btn-primary" onClick={action}>
        {actionLabel}
      </button>
    )}
  </div>
);
