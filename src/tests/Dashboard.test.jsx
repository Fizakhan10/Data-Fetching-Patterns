import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Dashboard from '../components/Dashboard';

// Mock fetch
global.fetch = vi.fn();

const mockDashboardData = {
  success: true,
  data: {
    stats: {
      totalRevenue: 50000,
      revenueChange: 12.5,
      totalUsers: 8500,
      userChange: 8.3,
      conversionRate: 3.2,
      conversionChange: 1.5,
      avgOrderValue: 125.50,
      orderValueChange: 2.1
    },
    revenueData: [
      { date: 'Jan 1', revenue: 2500 },
      { date: 'Jan 2', revenue: 3000 },
      { date: 'Jan 3', revenue: 2800 }
    ],
    categoryData: [
      { category: 'Electronics', sales: 8000 },
      { category: 'Clothing', sales: 6500 }
    ],
    trafficData: [
      { name: 'Direct', value: 400 },
      { name: 'Social', value: 300 }
    ],
    userGrowthData: [
      { date: 'Jan 1', newUsers: 150, returningUsers: 250 },
      { date: 'Jan 2', newUsers: 180, returningUsers: 280 }
    ],
    lastUpdated: new Date().toISOString()
  }
};

describe('Dashboard Component', () => {
  beforeEach(() => {
    fetch.mockClear();
    fetch.mockResolvedValue({
      ok: true,
      json: async () => mockDashboardData
    });
  });

  // Test 1: Component renders with loading state initially
  it('should show loading state initially', () => {
    render(<Dashboard />);
    expect(screen.getByText(/loading dashboard data/i)).toBeInTheDocument();
  });

  // Test 2: Component renders dashboard data after loading
  it('should render dashboard with data after loading', async () => {
    render(<Dashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Analytics Dashboard')).toBeInTheDocument();
    });

    // Check stat cards
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('$50,000')).toBeInTheDocument();
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('8,500')).toBeInTheDocument();
  });

  // Test 3: Date range filter works correctly
  it('should update data when date range filter changes', async () => {
    const user = userEvent.setup();
    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('Analytics Dashboard')).toBeInTheDocument();
    });

    const dateRangeSelect = screen.getByLabelText(/date range/i);
    await user.selectOptions(dateRangeSelect, '30days');

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('range=30days')
      );
    });
  });

  // Test 4: Category filter works correctly
  it('should update data when category filter changes', async () => {
    const user = userEvent.setup();
    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('Analytics Dashboard')).toBeInTheDocument();
    });

    const categorySelect = screen.getByLabelText(/category/i);
    await user.selectOptions(categorySelect, 'sales');

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('category=sales')
      );
    });
  });

  // Test 5: Error state displays correctly
  it('should show error message when fetch fails', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));
    
    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText(/error loading dashboard/i)).toBeInTheDocument();
      expect(screen.getByText(/network error/i)).toBeInTheDocument();
    });
  });

  // Test 6: Retry button works after error
  it('should retry fetching data when retry button is clicked', async () => {
    const user = userEvent.setup();
    fetch.mockRejectedValueOnce(new Error('Network error'));
    
    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText(/error loading dashboard/i)).toBeInTheDocument();
    });

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockDashboardData
    });

    const retryButton = screen.getByRole('button', { name: /try again/i });
    await user.click(retryButton);

    await waitFor(() => {
      expect(screen.getByText('Analytics Dashboard')).toBeInTheDocument();
    });
  });

  // Test 7: Chart titles are rendered
  it('should render all chart titles', async () => {
    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('Revenue Trend')).toBeInTheDocument();
      expect(screen.getByText('Category Performance')).toBeInTheDocument();
      expect(screen.getByText('Traffic Sources')).toBeInTheDocument();
      expect(screen.getByText('User Growth')).toBeInTheDocument();
    });
  });
});
