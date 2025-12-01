import axios, { type AxiosResponse, type AxiosRequestConfig } from 'axios';

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api', //按照环境进行了配置引入
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 定义通用的API响应类型
interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Response error:');
    Promise.reject(error)
  }
);

// 响应拦截器 - 保持简单，不修改返回结构
request.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log("=== response =====", response);
    return response;
  },
  (error) => {
    console.error('Response error:', error);
    if (error.response?.status === 401) {
      console.log('Unauthorized! Redirecting to login...');
      // token 无效或过期
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // window.location.href = '/login';
    }
    return
  }
);

// 类型化的请求函数 - 在这里处理业务逻辑
const api = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return request.get<ApiResponse<T>>(url, config).then(response => {
      if (response.data.code === 200) {
        return response.data.data;
      }
      throw new Error(response.data.message || '请求失败');
    });
  },
  
  post: <T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig): Promise<T> => {
    return request.post<ApiResponse<T>, AxiosResponse<ApiResponse<T>>, D>(url, data, config).then(response => {
      if (response.data.code === 200) {
        return response.data.data;
      }
      throw new Error(response.data.message || '请求失败');
    });
  },
  
  put: <T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig): Promise<T> => {
    return request.put<ApiResponse<T>, AxiosResponse<ApiResponse<T>>, D>(url, data, config).then(response => {
      if (response.data.code === 200) {
        return response.data.data;
      }
      throw new Error(response.data.message || '请求失败');
    });
  },
  
  delete: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return request.delete<ApiResponse<T>>(url, config).then(response => {
      if (response.data.code === 200) {
        return response.data.data;
      }
      throw new Error(response.data.message || '请求失败');
    });
  }
};

export default api;