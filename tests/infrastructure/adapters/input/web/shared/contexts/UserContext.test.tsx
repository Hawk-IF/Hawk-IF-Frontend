
import { renderHook, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, test, vi } from "vitest";

// Context
import { UserProvider, useUser } from "@web/shared/contexts/UserContext";

// Dependencies
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

// Entities
import type User from "@domain/entities/access/UserEntity";
import type Group from "@domain/entities/access/GroupEntity";
import type Campus from "@domain/entities/locations/CampusEntity";
import type Institution from "@domain/entities/locations/InstitutionEntity";

const mockUser = {} as User;
const mockGroups = [{} as Group];
const mockCampus = {} as Campus;
const mockInstitution = {} as Institution;

const mockSessionData = {
  user: mockUser,
  groups: mockGroups,
  campus: mockCampus,
  institution: mockInstitution,
};

const STORAGE_KEYS = [
  "hawkif:user-data:user",
  "hawkif:user-data:groups",
  "hawkif:user-data:campus",
  "hawkif:user-data:institution",
];

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <UserProvider>{children}</UserProvider>
    </QueryClientProvider>
  );
}

function renderUser() {
  return renderHook(() => useUser(), {
    wrapper: createWrapper(),
  });
}

function seedSession() {
  const values = [
    mockUser,
    mockGroups,
    mockCampus,
    mockInstitution,
  ];

  STORAGE_KEYS.forEach((key, index) => {
    sessionStorage.setItem(key, JSON.stringify(values[index]));
  });
}

describe("UserContext", () => {
  beforeEach(() => {
    sessionStorage.clear();

    vi.spyOn(
      useCaseDependencies.getAuthenticatedUser,
      "execute",
    ).mockResolvedValue(mockSessionData);

    vi.spyOn(
      useCaseDependencies.getGroupsOfAuthenticatedUser,
      "execute",
    ).mockResolvedValue(mockGroups);
  });

  test("deve iniciar com os valores padrão quando não existem dados armazenados", () => {
    const { result } = renderUser();

    expect(result.current.user).toBeNull();
    expect(result.current.groups).toEqual([]);
    expect(result.current.campus).toBeNull();
    expect(result.current.institution).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  test("deve recuperar os dados armazenados no Session Storage", () => {
    seedSession();

    const { result } = renderUser();

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.groups).toEqual(mockGroups);
    expect(result.current.campus).toEqual(mockCampus);
    expect(result.current.institution).toEqual(mockInstitution);
  });

  test("deve atualizar e persistir o usuário", () => {
    const { result } = renderUser();
    const newUser = {} as User;

    act(() => {
      result.current.setUser(newUser);
    });

    expect(result.current.user).toBe(newUser);
    expect(
      JSON.parse(sessionStorage.getItem(STORAGE_KEYS[0]) ?? "null"),
    ).toEqual(newUser);
  });

  test("deve remover o usuário quando receber null", () => {
    seedSession();

    const { result } = renderUser();

    act(() => {
      result.current.setUser(null);
    });

    expect(result.current.user).toBeNull();
    expect(sessionStorage.getItem(STORAGE_KEYS[0])).toBeNull();
  });

  test("deve atualizar e persistir os grupos", () => {
    const { result } = renderUser();
    const newGroups = [{} as Group, {} as Group];

    act(() => {
      result.current.setGroups(newGroups);
    });

    expect(result.current.groups).toEqual(newGroups);
    expect(
      JSON.parse(sessionStorage.getItem(STORAGE_KEYS[1]) ?? "null"),
    ).toEqual(newGroups);
  });

  test("deve recuperar e persistir os dados do usuário", async () => {
    const { result } = renderUser();

    await act(async () => {
      await result.current.refetchUser();
    });

    expect(
      useCaseDependencies.getAuthenticatedUser.execute,
    ).toHaveBeenCalledTimes(1);

    expect(result.current.user).toBe(mockUser);
    expect(result.current.groups).toEqual(mockGroups);
    expect(result.current.campus).toBe(mockCampus);
    expect(result.current.institution).toBe(mockInstitution);

    STORAGE_KEYS.forEach((key, index) => {
      const values = [
        mockUser,
        mockGroups,
        mockCampus,
        mockInstitution,
      ];

      expect(
        JSON.parse(sessionStorage.getItem(key) ?? "null"),
      ).toEqual(values[index]);
    });
  });

  test("não deve recuperar grupos quando já existem grupos armazenados", async () => {
    seedSession();

    const { result } = renderUser();

    await act(async () => {
      await result.current.refetchGroups();
    });

    expect(
      useCaseDependencies.getGroupsOfAuthenticatedUser.execute,
    ).not.toHaveBeenCalled();
  });

  test("deve recuperar e persistir os grupos quando não existem grupos armazenados", async () => {
    const { result } = renderUser();
    const newGroups = [{} as Group, {} as Group];

    vi.mocked(
      useCaseDependencies.getGroupsOfAuthenticatedUser.execute,
    ).mockResolvedValueOnce(newGroups);

    await act(async () => {
      await result.current.refetchGroups();
    });

    expect(result.current.groups).toEqual(newGroups);
    expect(
      JSON.parse(sessionStorage.getItem(STORAGE_KEYS[1]) ?? "null"),
    ).toEqual(newGroups);
  });

  test("deve finalizar o carregamento mesmo quando a recuperação dos grupos falhar", async () => {
    vi.mocked(
      useCaseDependencies.getGroupsOfAuthenticatedUser.execute,
    ).mockRejectedValueOnce(new Error("Erro ao recuperar grupos"));

    const { result } = renderUser();

    await act(async () => {
      await result.current.refetchGroups().catch(() => undefined);
    });

    expect(result.current.isLoading).toBe(false);
  });

  test("deve limpar todos os dados do contexto e do Session Storage", () => {
    seedSession();

    const { result } = renderUser();

    act(() => {
      result.current.clearAllUser();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.groups).toEqual([]);
    expect(result.current.campus).toBeNull();
    expect(result.current.institution).toBeNull();

    STORAGE_KEYS.forEach((key) => {
      expect(sessionStorage.getItem(key)).toBeNull();
    });
  });

  test("deve lançar erro quando utilizado fora do UserProvider", () => {
    vi.spyOn(console, "error").mockImplementation(() => { });

    expect(() => renderHook(() => useUser())).toThrow(
      "useUser deve ser utilizado dentro de UserProvider.",
    );
  });
});
