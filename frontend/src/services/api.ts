import axios, { AxiosResponse } from 'axios';
import { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  PDF, 
  PDFUploadResponse, 
  Highlight, 
  CreateHighlightRequest, 
  UpdateHighlightRequest,
  ApiResponse,
} from '../types';

export type IAxiosResp<T> = AxiosResponse<ApiResponse<T>>

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5500/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isAuthRequest = error.config?.url?.includes('/auth/login') || error.config?.url?.includes('/auth/register');
      
      if (!isAuthRequest) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response: IAxiosResp<AuthResponse> = await api.post('/auth/login', data);
    return response.data.data!;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response: IAxiosResp<AuthResponse> = await api.post('/auth/register', data);
    return response.data.data!;
  },

  getProfile: async (): Promise<any> => {
    const response: AxiosResponse<ApiResponse> = await api.get('/auth/profile');
    return response.data.data;
  },
};

export const pdfAPI = {
  upload: async (file: File): Promise<PDFUploadResponse> => {
    const formData = new FormData();
    formData.append('pdf', file);
    
    const response: IAxiosResp<PDFUploadResponse> = await api.post('/pdf/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data!;
  },

  getList: async (page = 1, limit = 10): Promise<{ pdfs: PDF[]; pagination: any }> => {
    const response: IAxiosResp<{ pdfs: PDF[]; pagination: any }> = await api.get(`/pdf/list?page=${page}&limit=${limit}`);
    return response.data.data!;
  },

  getPDF: async (uuid: string): Promise<PDF> => {
    const response: IAxiosResp<PDF> = await api.get(`/pdf/${uuid}`);
    return response.data.data!;
  },

  updatePDF: async (uuid: string, data: { originalName: string }): Promise<PDF> => {
    const response: IAxiosResp<PDF> = await api.put(`/pdf/${uuid}`, data);
    return response.data.data!;
  },

  deletePDF: async (uuid: string): Promise<void> => {
    await api.delete(`/pdf/${uuid}`);
  },
};

export const highlightAPI = {
  create: async (data: CreateHighlightRequest): Promise<Highlight> => {
    const response: IAxiosResp<Highlight> = await api.post('/highlights', data);
    return response.data.data!;
  },

  getByPDF: async (pdfUuid: string): Promise<Highlight[]> => {
    const response: IAxiosResp<Highlight[]> = await api.get(`/highlights/pdf/${pdfUuid}`);
    return response.data.data!;
  },

  getById: async (id: string): Promise<Highlight> => {
    const response: IAxiosResp<Highlight> = await api.get(`/highlights/${id}`);
    return response.data.data!;
  },

  update: async (id: string, data: UpdateHighlightRequest): Promise<Highlight> => {
    const response: IAxiosResp<Highlight> = await api.put(`/highlights/${id}`, data);
    return response.data.data!;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/highlights/${id}`);
  },
};

export default api;
