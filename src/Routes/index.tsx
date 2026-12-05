import { Routes, Route, Navigate } from "react-router-dom";
import NonAuthLayout from "@/Layouts/NonAuthLayout";
import VerticalLayout from "@/Layouts/VerticalLayout";
import AdminLayout from "@/Layouts/AdminLayout";
import NotFound from "@/pages/Public/NotFound";
import { AuthProtected } from "./AuthProtected";
import { publicRoutes, authRoutes, portalRoutes, adminRoutes } from "./allRoutes";
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<NonAuthLayout />}>
        {publicRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={r.component} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
      {authRoutes.map((r) => (
        <Route key={r.path} path={r.path} element={r.component} />
      ))}
      <Route
        element={
          <AuthProtected>
            <VerticalLayout />
          </AuthProtected>
        }
      >
        {portalRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={r.component} />
        ))}
      </Route>
      <Route element={<AdminLayout />}>
        {adminRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={r.component} />
        ))}
      </Route>
      <Route path="/account" element={<Navigate to="/app" replace />} />
      <Route path="/admin/dashboard" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
