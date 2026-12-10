import "./style.css";

// React Router
import { BrowserRouter } from "react-router";

// Providers
import AppRoutes from "./routes/AppRoutes";
import { UserProvider } from "./shared/contexts/UserContext";
import { AuthProvider } from "./shared/contexts/AuthContext";
import { QueryClientProvider } from "@tanstack/react-query";
import { RoutesProvider } from "./shared/contexts/RoutesContext";

// React Query
import queryClient from "@web/shared/lib/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <UserProvider>
          <AuthProvider>
            <RoutesProvider>
              <AppRoutes />
            </RoutesProvider>
          </AuthProvider>
        </UserProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
