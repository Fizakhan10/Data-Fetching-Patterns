import { create } from 'zustand';

// Global app store using Zustand
const useAppStore = create((set, get) => ({
  // Dashboard state
  dashboardData: null,
  dashboardLoading: false,
  dashboardError: null,
  dateRange: '7days',
  category: 'all',

  // File upload state
  uploadedFiles: [],
  uploadProgress: 0,
  isUploading: false,
  uploadError: null,

  // Dashboard actions
  setDashboardData: (data) => set({ dashboardData: data }),
  setDashboardLoading: (loading) => set({ dashboardLoading: loading }),
  setDashboardError: (error) => set({ dashboardError: error }),
  setDateRange: (range) => set({ dateRange: range }),
  setCategory: (category) => set({ category: category }),

  fetchDashboardData: async () => {
    const { dateRange, category } = get();
    set({ dashboardLoading: true, dashboardError: null });

    try {
      const response = await fetch(
        `http://localhost:3000/api/dashboard?range=${dateRange}&category=${category}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const result = await response.json();
      set({
        dashboardData: result.data,
        dashboardLoading: false,
        dashboardError: null,
      });
    } catch (error) {
      set({
        dashboardError: error.message,
        dashboardLoading: false,
        dashboardData: null,
      });
    }
  },

  // File upload actions
  addUploadedFile: (file) =>
    set((state) => ({
      uploadedFiles: [...state.uploadedFiles, file],
    })),

  setUploadProgress: (progress) => set({ uploadProgress: progress }),
  setIsUploading: (uploading) => set({ isUploading: uploading }),
  setUploadError: (error) => set({ uploadError: error }),

  clearUploadedFiles: () => set({ uploadedFiles: [] }),

  // Reset functions
  resetDashboard: () =>
    set({
      dashboardData: null,
      dashboardLoading: false,
      dashboardError: null,
      dateRange: '7days',
      category: 'all',
    }),

  resetUpload: () =>
    set({
      uploadProgress: 0,
      isUploading: false,
      uploadError: null,
    }),
}));

export default useAppStore;
