import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { MainLayout } from "./components/layout/MainLayout";
import { AdminLayout } from "./components/layout/AdminLayout";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { routerFutureConfig } from "./config/router.config";

// Public Pages (No login required - catalog only)
import { HomePage } from "./pages/public/HomePage";
import { ProductDetailPage } from "./pages/public/ProductDetailPage";

// Admin Pages (Login required for CRUD)
import { LoginPage } from "./pages/admin/LoginPage";
import { DashboardPage } from "./pages/admin/DashboardPage";
import { ProductManagementPage } from "./pages/admin/ProductManagementPage";
import { CategoryManagementPage } from "./pages/admin/CategoryManagementPage";

import "./index.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={routerFutureConfig}>
        <Routes>
          {/* ================================= */}
          {/* PUBLIC ROUTES - For catalog users */}
          {/* No login required                 */}
          {/* ================================= */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
          </Route>

          {/* ================================= */}
          {/* ADMIN ROUTES - For product CRUD   */}
          {/* Login required at /admin/login    */}
          {/* ================================= */}
          <Route path="/admin/login" element={<LoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="products" element={<ProductManagementPage />} />
            <Route path="categories" element={<CategoryManagementPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
