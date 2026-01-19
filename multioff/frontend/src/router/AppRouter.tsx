import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Marketplace from "../pages/Marketplace/Marketplace";
import Dashboard from "../pages/Dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import NotFound from "../pages/NotFound";
import PublishAccount from "../pages/PublishAccount/PublishAccount";
import MyAccount from "../pages/MyAccount/MyAccount";
import Novedades from "../pages/Novedades/Novedades";
import MyWallet from "../pages/MyWallet/MyWallet";


export default function AppRouter() {
  return (
    <Routes>
      {/* RUTAS PÚBLICAS (NO LOGUEADOS) */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* RUTAS CON LAYOUT */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />

        {/* NOVEDADES (PÚBLICA + LAYOUT) */}
        <Route path="/novedades" element={<Novedades />} />

        {/* RUTAS PROTEGIDAS */}
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <MyAccount />
            </ProtectedRoute>
          }
        />
        <Route
  path="/wallet"
  element={
    <ProtectedRoute>
      <MyWallet />
    </ProtectedRoute>
  }
/>
        <Route
          path="/publish"
          element={
            <ProtectedRoute>
              <PublishAccount />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
