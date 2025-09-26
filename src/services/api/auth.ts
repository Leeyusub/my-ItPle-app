import { apiClient } from './index';
import { User, ApiResponse } from '@/types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export const authApi = {
  // Login
  login: async (credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> => {
    return apiClient.post('/auth/login', credentials);
  },

  // Register
  register: async (userData: RegisterData): Promise<ApiResponse<AuthResponse>> => {
    return apiClient.post('/auth/register', userData);
  },

  // Logout
  logout: async (): Promise<ApiResponse<null>> => {
    return apiClient.post('/auth/logout');
  },

  // Refresh token
  refreshToken: async (): Promise<ApiResponse<AuthResponse>> => {
    return apiClient.post('/auth/refresh');
  },

  // Get current user
  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return apiClient.get('/auth/me');
  },

  // Update profile
  updateProfile: async (userData: Partial<User>): Promise<ApiResponse<User>> => {
    return apiClient.put('/auth/profile', userData);
  },

  // Change password
  changePassword: async (passwordData: {
    currentPassword: string;
    newPassword: string;
  }): Promise<ApiResponse<null>> => {
    return apiClient.put('/auth/password', passwordData);
  },

  // Forgot password
  forgotPassword: async (email: string): Promise<ApiResponse<null>> => {
    return apiClient.post('/auth/forgot-password', { email });
  },

  // Reset password
  resetPassword: async (resetData: {
    token: string;
    password: string;
  }): Promise<ApiResponse<null>> => {
    return apiClient.post('/auth/reset-password', resetData);
  },

  // Verify email
  verifyEmail: async (token: string): Promise<ApiResponse<null>> => {
    return apiClient.post('/auth/verify-email', { token });
  },

  // Resend verification email
  resendVerification: async (): Promise<ApiResponse<null>> => {
    return apiClient.post('/auth/resend-verification');
  },
};
