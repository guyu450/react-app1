import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  console.log('ProtectedRoute 渲染，检查认证状态:', isAuthenticated);

  useEffect(() => {
    console.log('ProtectRoute useEffect:isAuthenticated=', isAuthenticated);
  }, []);
  
  if (loading) {
      console.log('ProtectedRoute 渲染，loading=true，显示加载中...');
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">加载中...</div>
      </div>
    );
  }
  if (!isAuthenticated) {
    console.log('渲染， 用户未认证，重定向到登录页');
    // 重定向到登录页，并保存当前路径以便登录后返回
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;