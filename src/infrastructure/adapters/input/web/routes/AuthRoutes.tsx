import { Routes, Route, Navigate } from "react-router";

// Pages
import LoginPage from "@web/pages/auth/LoginPage";
import RegisterPage from "@web/pages/auth/RegisterPage";

// Layouts
import AuthLayout from "@web/layouts/AuthLayout";

const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={<Navigate to="/auth/login" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
};

export default AuthRoutes;
