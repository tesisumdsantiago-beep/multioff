import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Marketplace from "../pages/Marketplace/Marketplace";
import Dashboard from "../pages/Dashboard/Dashboard";
import Novedades from "../pages/Novedades/Novedades";

import PublishAccount from "../pages/PublishAccount/PublishAccount";
import MyAccount from "../pages/MyAccount/MyAccount";
import MyWallet from "../pages/MyWallet/MyWallet";

import TermsAndConditions from "../pages/Legal/TermsAndConditions";
import PrivacyPolicy from "../pages/Legal/PrivacyPolicy";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

import NotFound from "../pages/NotFound";

export default function AppRouter() {
  return (
    <Routes>
      {/* ===== AUTH ===== */}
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

      {/* ===== APP ===== */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/novedades" element={<Novedades />} />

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

      {/* ===== LEGALES ===== */}
      <Route path="/legal/terms" element={<TermsAndConditions />} />
      <Route path="/legal/privacy" element={<PrivacyPolicy />} />

      {/* ===== 404 ===== */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
