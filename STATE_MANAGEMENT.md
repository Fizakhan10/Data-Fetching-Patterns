# 🔄 State Management & Data Fetching Patterns

## Week 3 Part 1 - Global State with Zustand

---

## 📊 Overview

This project implements modern state management and data fetching patterns using **Zustand** for global state, **skeleton loaders** for loading states, and **empty states** for zero-data scenarios.

---

## ✅ Requirements Met

| Requirement | Status | Implementation |
|------------|--------|----------------|
| **Global State Solution** | ✅ | Zustand store with actions |
| **2+ Features Refactored** | ✅ | Dashboard & File Upload use shared state |
| **Skeleton Loaders** | ✅ | Custom skeleton components for all loading states |
| **Empty States** | ✅ | Comprehensive empty state components |
| **No Prop Drilling** | ✅ | Direct store access in components |

---

## 🎯 State Management with Zustand

### Why Zustand?

- **Simple API**: Easy to learn and use
- **No Boilerplate**: Less code than Redux
- **TypeScript Ready**: Full TypeScript support
- **Devtools**: React DevTools integration
- **Small Bundle**: Only 1KB gzipped
- **Flexible**: Works with any React pattern

### Store Structure

```javascript
// src/store/useStore.js
import { create } from 'zustand';

const useStore = create((set, get) => ({
  // State
  dashboardData: null,
  dashboardLoading: false,
  dashboardError: null,
  
  // Actions
  fetchDashboardData: async () => {
    // Fetch logic
  },
  
  setDashboardData: (data) => set({ dashboardData: data }),
}));
```

---

## 🔧 Refactored Features

### 1. Dashboard Component

**Before (Prop Drilling):**
```javascript
// Props passed through multiple levels
<Dashboard 
  data={data} 
  loading={loading} 
  error={error}
  onFilterChange={handleFilterChange}
/>
```

**After (Zustand Store):**
```javascript
// Direct store access, no props needed
const {
  dashboardData,
  dashboardLoading,
  dashboardError,
  fetchDashboardData
} = useStore();
```

**Benefits:**
- ✅ No prop drilling through components
- ✅ Centralized state management
- ✅ Easy to share state between components
- ✅ Automatic re-renders when state changes

### 2. App Navigation

**Before (Local State):**
```javascript
const [activeView, setActiveView] = useState('dashboard');
```

**After (Global State):**
```javascript
const { activeView, setActiveView } = useStore();
```

**Benefits:**
- ✅ State persists across component unmounts
- ✅ Other components can access active view
- ✅ Centralized navigation logic

---

## 🎨 Skeleton Loaders

### Implementation

**Components:**
- `StatCardSkeleton` - Loading state for stat cards
- `ChartSkeleton` - Loading state for charts
- `DashboardSkeleton` - Complete dashboard loading
- `FileUploadSkeleton` - File upload loading

**Usage:**
```javascript
if (loading) {
  return <DashboardSkeleton />;
}
```

**Features:**
- ✅ Shimmer animation effect
- ✅ Matches actual component layout
- ✅ Improves perceived performance
- ✅ Better UX than blank screens

### Animation

```css
@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s ease-in-out infinite;
}
```

---

## 🎭 Empty States

### Implementation

**Components:**
- `DashboardEmptyState` - No dashboard data
- `FileUploadEmptyState` - No files uploaded
- `SearchEmptyState` - No search results
- `EmptyState` - Generic empty state

**Usage:**
```javascript
if (!data || data.length === 0) {
  return <DashboardEmptyState onRetry={fetchData} />;
}
```

**Features:**
- ✅ Clear messaging
- ✅ Helpful icons
- ✅ Action buttons (retry, etc.)
- ✅ Suggestions for users
- ✅ Better than showing nothing

### Empty State Guidelines

1. **Be Helpful**: Explain why there's no data
2. **Provide Actions**: Offer ways to fix the situation
3. **Stay Positive**: Use encouraging language
4. **Show Context**: Explain what users can do

---

## 📦 Store Structure

### Dashboard State

```javascript
{
  // Data
  dashboardData: null | DashboardData,
  dashboardLoading: boolean,
  dashboardError: string | null,
  
  // Filters
  dashboardFilters: {
    dateRange: '7days' | '30days' | '90days' | 'year',
    category: string
  },
  
  // Actions
  fetchDashboardData: () => Promise<void>,
  setDashboardData: (data) => void,
  setDashboardError: (error) => void,
  setDashboardFilters: (filters) => void,
}
```

### File Upload State

```javascript
{
  // Data
  uploadedFiles: File[],
  uploadProgress: number,
  isUploading: boolean,
  uploadError: string | null,
  
  // Actions
  setUploadProgress: (progress) => void,
  setIsUploading: (isUploading) => void,
  addUploadedFile: (file) => void,
  clearUploadError: () => void,
}
```

### App State

```javascript
{
  // Navigation
  activeView: 'dashboard' | 'upload',
  
  // Actions
  setActiveView: (view) => void,
}
```

---

## 🔄 Data Fetching Pattern

### Centralized Fetching

```javascript
// In store
fetchDashboardData: async () => {
  const { dashboardFilters } = get();
  set({ dashboardLoading: true, dashboardError: null });

  try {
    const response = await fetch(
      `http://localhost:3000/api/dashboard?range=${dashboardFilters.dateRange}&category=${dashboardFilters.category}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch');
    }
    
    const result = await response.json();
    set({ 
      dashboardData: result.data,
      dashboardLoading: false
    });
  } catch (error) {
    set({ 
      dashboardError: error.message,
      dashboardLoading: false
    });
  }
}
```

### Component Usage

```javascript
// In component
const {
  dashboardData,
  dashboardLoading,
  dashboardError,
  fetchDashboardData
} = useStore();

useEffect(() => {
  fetchDashboardData();
}, []);
```

---

## 🎯 Benefits of This Approach

### 1. No Prop Drilling
**Before:**
```javascript
<App>
  <Header data={data} onFilter={handleFilter} />
  <Dashboard data={data} loading={loading}>
    <Chart data={data.chartData} />
    <Stats data={data.stats} />
  </Dashboard>
</App>
```

**After:**
```javascript
<App>
  <Header />
  <Dashboard>
    <Chart />
    <Stats />
  </Dashboard>
</App>
```

### 2. Centralized Logic
- All data fetching in one place
- Easy to test and maintain
- Consistent error handling
- Reusable across components

### 3. Better UX
- **Skeleton Loaders**: Show loading gracefully
- **Empty States**: Guide users when no data
- **Error States**: Clear error messages
- **Smooth Transitions**: No blank screens

### 4. Performance
- Only re-render components that use changed state
- Zustand uses React's built-in state
- No unnecessary re-renders
- Efficient updates

---

## 📚 Usage Examples

### Example 1: Accessing Dashboard Data

```javascript
import useStore from '../store/useStore';

function DashboardStats() {
  // Get only what you need
  const dashboardData = useStore(state => state.dashboardData);
  
  if (!dashboardData) return null;
  
  return (
    <div>
      <h2>${dashboardData.stats.totalRevenue}</h2>
    </div>
  );
}
```

### Example 2: Updating Filters

```javascript
import useStore from '../store/useStore';

function FilterBar() {
  const { dashboardFilters, setDashboardFilters } = useStore();
  
  return (
    <select 
      value={dashboardFilters.dateRange}
      onChange={(e) => setDashboardFilters({ dateRange: e.target.value })}
    >
      <option value="7days">Last 7 Days</option>
      <option value="30days">Last 30 Days</option>
    </select>
  );
}
```

### Example 3: Conditional Rendering

```javascript
import useStore from '../store/useStore';
import { DashboardSkeleton } from './SkeletonLoader';
import { DashboardEmptyState } from './EmptyState';

function Dashboard() {
  const {
    dashboardData,
    dashboardLoading,
    dashboardError,
    fetchDashboardData
  } = useStore();
  
  // Loading state
  if (dashboardLoading) {
    return <DashboardSkeleton />;
  }
  
  // Error state
  if (dashboardError) {
    return <DashboardEmptyState onRetry={fetchDashboardData} />;
  }
  
  // Empty state
  if (!dashboardData) {
    return <DashboardEmptyState onRetry={fetchDashboardData} />;
  }
  
  // Success state
  return <div>{/* Render dashboard */}</div>;
}
```

---

## 🧪 Testing State Management

### Testing Store

```javascript
import { renderHook, act } from '@testing-library/react';
import useStore from './useStore';

test('should fetch dashboard data', async () => {
  const { result } = renderHook(() => useStore());
  
  await act(async () => {
    await result.current.fetchDashboardData();
  });
  
  expect(result.current.dashboardData).toBeDefined();
  expect(result.current.dashboardLoading).toBe(false);
});
```

### Testing Components with Store

```javascript
import { render, screen } from '@testing-library/react';
import useStore from './store/useStore';
import Dashboard from './Dashboard';

// Mock the store
vi.mock('./store/useStore');

test('shows skeleton while loading', () => {
  useStore.mockReturnValue({
    dashboardLoading: true,
    dashboardData: null,
    dashboardError: null
  });
  
  render(<Dashboard />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});
```

---

## 🎓 Key Learnings

### State Management
- ✅ Global state eliminates prop drilling
- ✅ Zustand is simpler than Redux
- ✅ Actions keep logic centralized
- ✅ TypeScript support improves DX

### Loading States
- ✅ Skeleton loaders improve perceived performance
- ✅ Match skeleton to actual layout
- ✅ Shimmer animation looks professional
- ✅ Better than spinners alone

### Empty States
- ✅ Never show blank screens
- ✅ Always provide context and actions
- ✅ Help users understand why there's no data
- ✅ Suggest next steps

### Data Fetching
- ✅ Centralize fetch logic in store
- ✅ Handle all states (loading, error, success, empty)
- ✅ Provide retry mechanisms
- ✅ Clear error messages

---

## 📖 Further Reading

- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React State Management](https://react.dev/learn/managing-state)
- [Skeleton Screens](https://www.lukew.com/ff/entry.asp?1797)
- [Empty States Best Practices](https://www.nngroup.com/articles/empty-states/)

---

## 🎬 Video Recording Tips

### Show in Your Video:

1. **Global State** (30 sec)
   - Show useStore.js
   - Highlight no prop drilling
   - Show multiple components using same state

2. **Skeleton Loaders** (30 sec)
   - Refresh page
   - Show skeleton loading
   - Point out shimmer animation
   - Show transition to real content

3. **Empty States** (30 sec)
   - Clear all data / Show empty scenario
   - Point out helpful messaging
   - Show retry button
   - Show suggestions

4. **Refactored Components** (30 sec)
   - Show Dashboard.jsx before/after
   - Show App.jsx using store
   - Highlight removed prop drilling

---

**State Management Complete! 🎉**

Your app now has professional state management, smooth loading states, and helpful empty states!
