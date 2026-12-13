import "./style.css";

// React Router
import { BrowserRouter } from "react-router";

// Providers
import AppRoutes from "./routes/AppRoutes";
import { UserProvider } from "./shared/contexts/UserContext";
import { AuthProvider } from "./shared/contexts/AuthContext";
import { QueryClientProvider } from "@tanstack/react-query";
import { RoutesProvider } from "./shared/contexts/RoutesContext";
import { LocalStorageProvider } from "./shared/contexts/LocalStorageContext";

// React Query
import queryClient from "@web/shared/lib/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <UserProvider>
          <RoutesProvider>
            <LocalStorageProvider>
              <AuthProvider>
                <AppRoutes />
              </AuthProvider>
            </LocalStorageProvider>
          </RoutesProvider>
        </UserProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
