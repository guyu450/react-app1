import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  // 加载环境变量，process.cwd() 表示项目根目录
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: [react()],
    resolve: {
      // 路径别名（避免相对路径嵌套）
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    server: {
      port: 3000, // 固定开发端口
      open: true, // 启动时自动打开浏览器
      proxy: {
        // 接口代理（根据实际后端地址配置）
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    },
    // base: '/static/', 
    build: {
      // 生产构建优化
      outDir: 'dist',
      // outDir: '/Users/jiesen/PycharmProjects/fastApiProject/static', //直接将资源输出到后端项目中
      // emptyOutDir: true,// 每次构建前清空输出目录
      // assetsDir: "assets", // 静态资源子目录（会生成 dist/assets）
      sourcemap: process.env.NODE_ENV !== 'production', // 开发环境保留sourcemap
      rollupOptions: {
        output: {
          // 静态资源分类打包
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: '[ext]/[name]-[hash].[ext]'
        }
      }
    }
  }
})