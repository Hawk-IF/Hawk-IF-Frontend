import { Routes, Route } from "react-router";

// Routes
import AuthRoutes from "./AuthRoutes";
import DashboardRoutes from "./DashboardRoutes";

// Pages
import LoadingPage from "../pages/LoadingPage";

// Hooks
import { useAuth } from "@web/contexts/AuthContext";

const AppRoutes = () => {
  const { isAuthenticated, verifyToken } = useAuth();
  const { isLoading: verifyTokenIsLoading } = verifyToken;

  if (verifyTokenIsLoading) {
    return <LoadingPage />;
  }

  return (
    <Routes>
      {isAuthenticated ? (
        <Route path="/*" element={<DashboardRoutes />} />
      ) : (
        <Route path="/*" element={<AuthRoutes />} />
      )}
    </Routes>
  );
};

export default AppRoutes;
