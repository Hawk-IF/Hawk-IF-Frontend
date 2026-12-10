import { Routes, Route, Navigate } from "react-router";

// Routes
import AuthRoutes from "./AuthRoutes";
import DashboardRoutes from "./DashboardRoutes";

// Pages
import LoadingPage from "../pages/LoadingPage";
import ForbiddenPage from "../pages/ForbiddenPage";

// Contexts
import { useAuth } from "@/src/infrastructure/adapters/input/web/shared/contexts/AuthContext";
import { useUser } from "../shared/contexts/UserContext";
import { useRoutes } from "../shared/contexts/RoutesContext";

const AppRoutes = () => {
  const { isAuthenticated, verifyToken } = useAuth();
  const { isLoading: userIsLoading } = useUser();
  const { canAccessRoute, routes } = useRoutes();
  const { isLoading: verifyTokenIsLoading } = verifyToken;

  if (verifyTokenIsLoading || userIsLoading) {
    return <LoadingPage />;
  }

  if (!isAuthenticated && !canAccessRoute()) {
    return <Navigate to={routes.LOGIN.path} replace />;
  }

  if (isAuthenticated && !canAccessRoute()) {
    return <ForbiddenPage />;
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
