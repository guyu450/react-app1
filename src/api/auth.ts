import api from '@/utils/request';
import { type AuthResult, type AuthUser,type ProtectedData } from '@/types/auth';

// API 方法
export const authAPI = {
  login: (email: string, password: string): Promise<AuthResult> => {
    return api.post('/auth/login', { email, password });
  },
  
  getCurrentUser: (): Promise<AuthUser> => {
    return api.get('/auth/me');
  },
  
  logout: (): Promise<string> => {
    return api.post('/auth/logout');
  },
};

export const protectedAPI = {
  getProtectedData: (): Promise<ProtectedData> => {
    return api.get('/protected-data');
  },
};