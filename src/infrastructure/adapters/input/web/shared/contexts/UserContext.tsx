import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";
import { useSessionStorage } from "usehooks-ts";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type Campus from "@/src/domain/entities/locations/CampusEntity";
import type Institution from "@/src/domain/entities/locations/InstitutionEntity";

type UserContextValueType = {
  user: User | null;
  groups: Group[];
  campus: Campus | null;
  institution: Institution | null;
  isLoading: boolean;
  clearAllUser: () => void;
  setUser: (user: User | null) => void;
  setGroups: (groups: Group[]) => void;
  refetchUser: () => Promise<void>;
  refetchGroups: () => Promise<void>;
};

type UserSessionData = {
  user: User | null;
  campus: Campus | null;
  institution: Institution | null;
  groups: Group[];
};

const USER_QUERY_KEY = ["user", "me"] as const;

const UserContext = createContext<UserContextValueType | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();
  const [isFetchingGroups, setIsFetchingGroups] = useState(false);

  const [userStorage, setUserStorage, removeUserStorage] =
    useSessionStorage<User | null>("hawkif:user-data:user", null);

  const [groupsStorage, setGroupsStorage, removeGroupsStorage] =
    useSessionStorage<Group[]>("hawkif:user-data:groups", []);

  const [campusStorage, setCampusStorage, removeCampusStorage] =
    useSessionStorage<Campus | null>("hawkif:user-data:campus", null);

  const [institutionStorage, setInstitutionStorage, removeInstitutionStorage] =
    useSessionStorage<Institution | null>("hawkif:user-data:institution", null);

  const setGroups = useCallback(
    (newGroups: Group[]) => {
      queryClient.setQueryData<UserSessionData>(USER_QUERY_KEY, (prev) => ({
        user: prev?.user ?? userStorage,
        campus: prev?.campus ?? campusStorage,
        institution: prev?.institution ?? institutionStorage,
        groups: newGroups,
      }));
      setGroupsStorage(newGroups);
    },
    [
      queryClient,
      userStorage,
      campusStorage,
      institutionStorage,
      setGroupsStorage,
    ],
  );

  const setUser = useCallback(
    (newUser: User | null) => {
      queryClient.setQueryData<UserSessionData>(USER_QUERY_KEY, (prev) => ({
        user: newUser,
        groups: prev?.groups ?? groupsStorage,
        campus: prev?.campus ?? campusStorage,
        institution: prev?.institution ?? institutionStorage,
      }));

      if (newUser) {
        setUserStorage(newUser);
      } else {
        removeUserStorage();
      }
    },
    [
      queryClient,
      groupsStorage,
      campusStorage,
      institutionStorage,
      setUserStorage,
      removeUserStorage,
    ],
  );

  const {
    data: sessionData,
    isFetching: isFetchingUser,
    refetch: triggerRefetchUser,
  } = useQuery<UserSessionData>({
    queryKey: USER_QUERY_KEY,
    queryFn: async () => {
      const response = await useCaseDependencies.getAuthenticatedUser.execute();

      setUserStorage(response.user);
      setGroupsStorage(response.groups);
      setCampusStorage(response.campus);
      setInstitutionStorage(response.institution);

      return {
        user: response.user,
        groups: response.groups,
        campus: response.campus,
        institution: response.institution,
      };
    },
    initialData: () => {
      if (userStorage && campusStorage && institutionStorage) {
        return {
          user: userStorage,
          groups: groupsStorage,
          campus: campusStorage,
          institution: institutionStorage,
        };
      }
      return undefined;
    },
    enabled: false,
    staleTime: Infinity,
  });

  const refetchUser = useCallback(async () => {
    await triggerRefetchUser();
  }, [triggerRefetchUser]);

  const refetchGroups = useCallback(async () => {
    const currentGroups = sessionData?.groups ?? groupsStorage;
    if (currentGroups.length > 0) return;

    setIsFetchingGroups(true);
    try {
      const fetchedGroups =
        await useCaseDependencies.getGroupsOfAuthenticatedUser.execute();
      setGroups(fetchedGroups);
    } finally {
      setIsFetchingGroups(false);
    }
  }, [sessionData?.groups, groupsStorage, setGroups]);

  const clearAllUser = useCallback(() => {
    removeUserStorage();
    removeGroupsStorage();
    removeCampusStorage();
    removeInstitutionStorage();

    queryClient.setQueryData<UserSessionData>(USER_QUERY_KEY, {
      user: null,
      groups: [],
      campus: null,
      institution: null,
    });
  }, [
    queryClient,
    removeUserStorage,
    removeGroupsStorage,
    removeCampusStorage,
    removeInstitutionStorage,
  ]);

  const contextValue = useMemo(
    () => ({
      user: sessionData?.user ?? null,
      campus: sessionData?.campus ?? null,
      institution: sessionData?.institution ?? null,
      groups: sessionData?.groups ?? [],
      isLoading: isFetchingUser || isFetchingGroups,
      clearAllUser,
      setUser,
      setGroups,
      refetchUser,
      refetchGroups,
    }),
    [
      sessionData,
      isFetchingUser,
      isFetchingGroups,
      clearAllUser,
      setUser,
      setGroups,
      refetchUser,
      refetchGroups,
    ],
  );

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser deve ser utilizado dentro de UserProvider.");
  }
  return context;
};
