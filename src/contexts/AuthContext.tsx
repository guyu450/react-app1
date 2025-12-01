
import React, { createContext, useState, useEffect,useContext, type ReactNode } from 'react';
import { authAPI } from '@/api/auth';
import {type AuthContextType, type AuthUser } from '@/types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  // const [isAuthenticated, setIsAuthenticated] = useState(false);
  console.log('AuthProvider 渲染，认证状态:', !!user);
  // 初始化时检查认证状态，每次重新渲染检查
  useEffect(() => {
    checkAuthStatus();
  }, []);
  const checkAuthStatus = async () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    console.log('AuthProvider useEffect 检查认证状态...', token, savedUser);
    if (token && savedUser) {
      try {
        // 验证 token 是否有效
        const response = await authAPI.getCurrentUser();
        console.log('checkAuthStatus，当前用户:', response);
        setUser(response);
        // setIsAuthenticated(!!response);
      } catch (error) {
        // 输出错误以避免 'error' 被声明但未使用的 lint 报错，且 token 无效时清除存储
        console.error('Failed to validate token:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await authAPI.login(email, password);
      
      if (response.access_token) {
        const { access_token, user } = response;
    
        // 保存到 localStorage
        localStorage.setItem('token', access_token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setUser(user);
        console.log('登陆用户成功:', email,!!user);
        console.log('保存的用户信息localStorage:', localStorage.getItem('user'));        
        return true;
      }
      return false;
    } catch (error: unknown) {
      console.error('登录失败:', error);
      return false;
    }
  };

  const logout = () => {
    console.log('用户登出');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    // 可以调用后端的退出接口
    authAPI.logout().catch(console.error);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};