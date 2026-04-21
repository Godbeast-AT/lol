import { create } from 'zustand';
import axios from 'axios';
import { PDF } from '../types';
import { auth } from '../lib/firebase.ts';

interface PDFState {
  pdfs: PDF[];
  isLoading: boolean;
  error: string | null;
  fetchPDFs: (filters?: { category?: string; minRating?: number; maxPrice?: number; search?: string }) => Promise<void>;
  fetchPDFById: (id: string) => Promise<PDF | null>;
  uploadPDF: (formData: FormData) => Promise<void>;
}

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || '/api') + '/pdfs',
});

// Add a request interceptor to include the token
api.interceptors.request.use(async (config) => {
  const currentUser = auth.currentUser;
  if (currentUser) {
    const token = await currentUser.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const usePDFStore = create<PDFState>((set) => ({
  pdfs: [],
  isLoading: false,
  error: null,

  fetchPDFs: async (filters) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get('/', { params: filters });
      set({ pdfs: data, isLoading: false });
    } catch (error: any) {
      set({ error: error.response?.data?.error || error.message, isLoading: false });
    }
  },

  fetchPDFById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get(`/${id}`);
      set({ isLoading: false });
      return data;
    } catch (error: any) {
      set({ error: error.response?.data?.error || error.message, isLoading: false });
      return null;
    }
  },

  uploadPDF: async (formData) => {
    set({ isLoading: true, error: null });
    try {
      await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ error: error.response?.data?.error || error.message, isLoading: false });
      throw error;
    }
  },
}));

export default usePDFStore;
