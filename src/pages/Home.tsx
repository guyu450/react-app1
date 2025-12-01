import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { protectedAPI } from '@/api/auth';
import { type ProtectedData } from '@/types/auth'


const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const [protectedData, setProtectedData] = useState<ProtectedData | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProtectedData = async () => {
    setLoading(true);
    try {
      const response = await protectedAPI.getProtectedData();
      setProtectedData(response);
    } catch (error) {
      console.error('获取受保护数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">首页</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">欢迎，{user?.name}</span>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">受保护的内容</h2>
            
            <button
              onClick={fetchProtectedData}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 disabled:opacity-50"
            >
              {loading ? '加载中...' : '获取受保护数据'}
            </button>

            {protectedData && (
              <div className="mt-4 p-4 bg-green-50 rounded-md">
                <p className="text-green-800">{protectedData.message}</p>
                <ul className="list-disc list-inside mt-2">
                  {protectedData.data.map((item, index) => (
                    <li key={index} className="text-green-700">{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
export default Home;