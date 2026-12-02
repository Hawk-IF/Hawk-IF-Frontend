import { Routes, Route, Navigate } from "react-router";

// Layouts
import DashboardLayout from "@web/layouts/DashboardLayout";

// Pages
import NotFoundPage from "@web/pages/NotFoundPage";
import HomePage from "@/src/infrastructure/adapters/input/web/pages/dashboard/HomePage";

const DashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<HomePage />} />
      </Route>

      <Route path="/auth/*" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default DashboardRoutes;
