import { createContext, type ReactNode, useContext } from "react";

// DI
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

// Entities
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

// React Query
import {
  useMutation,
  useQuery,
  type UseMutationResult,
  type UseQueryResult,
  useQueryClient,
} from "@tanstack/react-query";

// Contexts
import { useUser } from "./UserContext";
import { useLocalStorage } from "./LocalStorageContext";

type AuthContextValueType = {
  isAuthenticated: boolean;

  register: UseMutationResult<
    { user: User; groups: Group[] },
    Error,
    { name: string; email: string; password: string; campus_id: string }
  >;
  loginWithDevelopment: UseMutationResult<
    { user: User; groups: Group[] },
    Error,
    { email: string }
  >;
  loginWithSuap: UseMutationResult<void, Error, void>;
  loginWithSystem: UseMutationResult<
    { user: User; groups: Group[] },
    Error,
    { identifier: string; password: string }
  >;
  refreshToken: UseMutationResult<void, Error, void>;
  verifyToken: UseQueryResult<boolean, Error>;
  logout: UseMutationResult<void, Error, void>;
};

const AuthContext = createContext<AuthContextValueType | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { removeQuickAccessIds } = useLocalStorage();
  const { setUser, setGroups, refetchUser, clearAllUser } = useUser();
  const queryClient = useQueryClient();

  const setAuthStatus = (status: boolean) => {
    queryClient.setQueryData(["auth", "verify-token"], status);
  };

  const handleUnauthenticated = () => {
    setAuthStatus(false);
    clearAllUser();
    removeQuickAccessIds();
  };

  const handleAuthenticated = (data: { user: User; groups: Group[] }) => {
    setAuthStatus(true);
    setUser(data.user);
    setGroups(data.groups);
  };

  const register = useMutation({
    mutationFn: ({
      name,
      email,
      password,
      campus_id,
    }: {
      name: string;
      email: string;
      password: string;
      campus_id: string;
    }) =>
      useCaseDependencies.register.execute(name, email, password, campus_id),
    onSuccess: handleAuthenticated,
  });

  const loginWithDevelopment = useMutation({
    mutationFn: ({ email }: { email: string }) =>
      useCaseDependencies.loginWithDevelopment.execute(email),
    onSuccess: handleAuthenticated,
  });

  const loginWithSuap = useMutation({
    mutationFn: () => useCaseDependencies.loginWithSuap.execute(),
  });

  const loginWithSystem = useMutation({
    mutationFn: ({
      identifier,
      password,
    }: {
      identifier: string;
      password: string;
    }) => useCaseDependencies.loginWithSystem.execute(identifier, password),
    onSuccess: handleAuthenticated,
  });

  const refreshToken = useMutation({
    mutationFn: () => useCaseDependencies.refreshToken.execute(),
    onSuccess: async () => {
      setAuthStatus(true);
      await refetchUser();
    },
    onError: () => {
      handleUnauthenticated();
    },
    retry: false,
  });

  const verifyToken = useQuery({
    queryKey: ["auth", "verify-token"],
    queryFn: async () => {
      try {
        await useCaseDependencies.verifyToken.execute();
        await refetchUser();
        return true;
      } catch {
        try {
          await refreshToken.mutateAsync();
          return true;
        } catch {
          return false;
        }
      }
    },
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });

  const logout = useMutation({
    mutationFn: () => useCaseDependencies.logout.execute(),
    onSettled: () => {
      handleUnauthenticated();
    },
  });

  const isAuthenticated = verifyToken.data ?? false;

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        register,
        loginWithDevelopment,
        loginWithSuap,
        loginWithSystem,
        refreshToken,
        verifyToken,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser utilizado dentro de AuthProvider.");
  }

  return context;
};
