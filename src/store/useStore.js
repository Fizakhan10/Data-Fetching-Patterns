import { create } from 'zustand';

// Global state store using Zustand
const useStore = create((set, get) => ({
  // Dashboard state
  dashboardData: null,
  dashboardLoading: false,
  dashboardError: null,
  dashboardFilters: {
    dateRange: '7days',
    category: 'all'
  },

  // File upload state
  uploadedFiles: [],
  uploadProgress: 0,
  isUploading: false,
  uploadError: null,

  // App state
  activeView: 'dashboard',

  // Dashboard actions
  setDashboardLoading: (loading) => set({ dashboardLoading: loading }),
  
  setDashboardData: (data) => set({ 
    dashboardData: data,
    dashboardLoading: false,
    dashboardError: null
  }),
  
  setDashboardError: (error) => set({ 
    dashboardError: error,
    dashboardLoading: false
  }),
  
  setDashboardFilters: (filters) => set((state) => ({
    dashboardFilters: { ...state.dashboardFilters, ...filters }
  })),

  fetchDashboardData: async () => {
    const { dashboardFilters } = get();
    set({ dashboardLoading: true, dashboardError: null });

    try {
      const response = await fetch(
        `http://localhost:3000/api/dashboard?range=${dashboardFilters.dateRange}&category=${dashboardFilters.category}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }
      
      const result = await response.json();
      set({ 
        dashboardData: result.data,
        dashboardLoading: false,
        dashboardError: null
      });
    } catch (error) {
      set({ 
        dashboardError: error.message,
        dashboardLoading: false
      });
    }
  },

  // File upload actions
  setUploadProgress: (progress) => set({ uploadProgress: progress }),
  
  setIsUploading: (isUploading) => set({ isUploading }),
  
  setUploadError: (error) => set({ uploadError: error }),
  
  addUploadedFile: (file) => set((state) => ({
    uploadedFiles: [...state.uploadedFiles, file]
  })),

  clearUploadError: () => set({ uploadError: null }),

  // App actions
  setActiveView: (view) => set({ activeView: view }),
}));

export default useStore;
