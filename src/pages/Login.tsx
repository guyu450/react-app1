import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LocationState {
  from?: {
    pathname: string;
  };
}
// 定义错误响应的类型
interface ErrorResponse {
  response?: {
    data?: {
      error?: string;
    };
  };
  message?: string;
}
const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LocationState)?.from?.pathname || '/';
  console.log('Login 页面，来源路径：', from);
  // 如果已登录，重定向到首页或来源页面
  useEffect(() => {
    if (isAuthenticated) {
    const from = (location.state as LocationState)?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
    const from = (location.state as LocationState)?.from?.pathname || '/';
        console.log('登录成功，重定向中...', from);
        navigate(from, { replace: true });
      } else {
        setError('登录失败，请检查邮箱和密码');
      }
    }  catch (err: unknown) {
        // 更安全的错误处理方式
        let errorMessage = '登录失败';
        
        // 使用类型守卫检查错误结构
        if (typeof err === 'object' && err !== null) {
            // 断言为错误响应类型
            const errorResponse = err as ErrorResponse;
            // 优先取响应中的错误信息
            if (errorResponse.response?.data?.error) {
            errorMessage = errorResponse.response.data.error;
            } 
            // 如果是标准 Error 对象，取其 message
            else if ('message' in errorResponse && typeof errorResponse.message === 'string') {
            errorMessage = errorResponse.message;
            }
        } 
        // 处理字符串类型的错误
        else if (typeof err === 'string') {
            errorMessage = err;
        }
        
        setError(errorMessage);
        } finally {
        setLoading(false);
        }
  };

  // 测试账号提示
  const fillTestAccount = () => {
    setEmail('admin@example.com');
    setPassword('password123');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            登录您的账户
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">
                邮箱地址
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="邮箱地址"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                密码
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? '登录中...' : '登录'}
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={fillTestAccount}
              className="text-sm text-indigo-600 hover:text-indigo-500"
            >
              使用测试账号
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;