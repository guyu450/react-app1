// 示例：src/App.tsx
// import OrderList from '@/components/common/OrderList';

// function App() {
//   // return <OrderList />;
//   return <OrderList />;

// }

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import Login from '@/pages/Login';
import Home from '@/pages/Home';
import OrderList from './components/common/OrderList';
import { routePaths , type PerPath } from '@/route/routePaths';

const App: React.FC = () => {

  const elements = routePaths.map((route: PerPath, index: number) => {
    if (route.needAuth) {
      return (
        <Route
          key={index}
          path={route.path}
          element={
            <ProtectedRoute>
              {route.component}
            </ProtectedRoute>
          }
        />
      );
    } else {
      return <Route key={index} path={route.path} element={route.component} />;
    }
  }
);
  return (
    <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {elements}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
    </AuthProvider>
  );
};

export default App;