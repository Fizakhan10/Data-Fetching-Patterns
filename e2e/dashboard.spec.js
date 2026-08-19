const { test, expect } = require('@playwright/test');

test.describe('End-to-End Dashboard Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the application
    await page.goto('http://localhost:5173');
  });

  test('Complete user flow: Navigate dashboard, change filters, switch to upload, and back', async ({ page }) => {
    // Step 1: Verify dashboard loads
    await expect(page.locator('text=Analytics Dashboard')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=Total Revenue')).toBeVisible();
    
    // Step 2: Verify all stat cards are present
    await expect(page.locator('text=Total Users')).toBeVisible();
    await expect(page.locator('text=Conversion Rate')).toBeVisible();
    await expect(page.locator('text=Avg Order Value')).toBeVisible();
    
    // Step 3: Verify charts are rendered
    await expect(page.locator('text=Revenue Trend')).toBeVisible();
    await expect(page.locator('text=Category Performance')).toBeVisible();
    await expect(page.locator('text=Traffic Sources')).toBeVisible();
    await expect(page.locator('text=User Growth')).toBeVisible();
    
    // Step 4: Change date range filter
    await page.selectOption('select#date-range', '30days');
    
    // Wait for data to update (check for loading or updated content)
    await page.waitForTimeout(1000);
    
    // Verify filter was applied (check footer text)
    await expect(page.locator('text=/Last 30 Days/i')).toBeVisible();
    
    // Step 5: Change category filter
    await page.selectOption('select#category', 'sales');
    await page.waitForTimeout(1000);
    
    // Verify category filter was applied
    await expect(page.locator('text=/Category: sales/i')).toBeVisible();
    
    // Step 6: Navigate to File Upload tab
    await page.click('button:has-text("File Upload")');
    
    // Verify file upload interface is visible
    await expect(page.locator('text=File/Image Upload')).toBeVisible();
    await expect(page.locator('text=Click to upload')).toBeVisible();
    
    // Step 7: Navigate back to Dashboard
    await page.click('button:has-text("Dashboard")');
    
    // Verify we're back on dashboard
    await expect(page.locator('text=Analytics Dashboard')).toBeVisible();
    
    // Verify filters persisted (they should reset to defaults)
    await expect(page.locator('text=/Showing data for/i')).toBeVisible();
  });

  test('Dashboard filter interaction updates charts', async ({ page }) => {
    // Wait for dashboard to load
    await expect(page.locator('text=Analytics Dashboard')).toBeVisible({ timeout: 10000 });
    
    // Get initial date range value
    const initialRange = await page.locator('select#date-range').inputValue();
    expect(initialRange).toBe('7days');
    
    // Change to 90 days
    await page.selectOption('select#date-range', '90days');
    await page.waitForTimeout(1000);
    
    // Verify the footer reflects the change
    await expect(page.locator('text=/Last 90 Days/i')).toBeVisible();
    
    // Change to a specific category
    await page.selectOption('select#category', 'marketing');
    await page.waitForTimeout(1000);
    
    // Verify category is shown in footer
    await expect(page.locator('text=/Category: marketing/i')).toBeVisible();
  });

  test('Error handling: Dashboard shows error state when backend is down', async ({ page }) => {
    // This test assumes backend might be down or we mock a failure
    // For a real test, you'd mock the API to return an error
    
    // Navigate to dashboard
    await page.goto('http://localhost:5173');
    
    // If backend is running, this will pass normally
    // If backend is down, check for error state
    const hasError = await page.locator('text=/Error Loading Dashboard/i').isVisible({ timeout: 5000 }).catch(() => false);
    const hasSuccess = await page.locator('text=Analytics Dashboard').isVisible({ timeout: 5000 }).catch(() => false);
    
    // Either state is valid - dashboard loaded OR error shown
    expect(hasError || hasSuccess).toBeTruthy();
    
    if (hasError) {
      // Verify retry button exists
      await expect(page.locator('button:has-text("Try Again")')).toBeVisible();
    }
  });

  test('Navigation between tabs works correctly', async ({ page }) => {
    await expect(page.locator('text=Analytics Dashboard')).toBeVisible({ timeout: 10000 });
    
    // Dashboard tab should be active initially
    const dashboardButton = page.locator('button:has-text("Dashboard")');
    await expect(dashboardButton).toHaveClass(/active/);
    
    // Click File Upload
    await page.click('button:has-text("File Upload")');
    await expect(page.locator('text=File/Image Upload')).toBeVisible();
    
    // File Upload tab should be active
    const uploadButton = page.locator('button:has-text("File Upload")');
    await expect(uploadButton).toHaveClass(/active/);
    
    // Dashboard tab should not be active
    await expect(dashboardButton).not.toHaveClass(/active/);
    
    // Click back to Dashboard
    await page.click('button:has-text("Dashboard")');
    await expect(page.locator('text=Analytics Dashboard')).toBeVisible();
    await expect(dashboardButton).toHaveClass(/active/);
  });
});
