import { describe, test, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCampusInfinite } from "@web/shared/hooks/useCampusInfinite";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";
import type { PaginatedResult } from "@/src/application/ports/shared/Pagination";
import type Campus from "@/src/domain/entities/locations/CampusEntity";
import type Institution from "@/src/domain/entities/locations/InstitutionEntity";

vi.mock("@/src/core/di/UseCaseDependencies", () => ({
    default: {
        getAllCampuses: {
            execute: vi.fn(),
        },
    },
}));

type CampusItem = { campus: Campus; institution: Institution };

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });

    return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};

describe("useCampusInfinite", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve carregar a primeira página de campi com sucesso", async () => {
        const mockResponse = {
            data: [
                { id: "1", name: "Campus A" },
                { id: "2", name: "Campus B" },
            ],
            total: 2,
        } as unknown as PaginatedResult<CampusItem>;

        vi.mocked(useCaseDependencies.getAllCampuses.execute).mockResolvedValueOnce(
            mockResponse,
        );

        const { result } = renderHook(() => useCampusInfinite(), {
            wrapper: createWrapper(),
        });

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data?.pages).toHaveLength(1);
        expect(result.current.data?.pages[0].data).toEqual(mockResponse.data);
        expect(result.current.hasNextPage).toBe(false);

        expect(useCaseDependencies.getAllCampuses.execute).toHaveBeenCalledOnce();
        expect(useCaseDependencies.getAllCampuses.execute).toHaveBeenCalledWith(
            { offset: 0, limit: 20 },
            undefined,
        );
    });

    test("deve encaminhar institutionId para getAllCampuses.execute", async () => {
        const institutionId = "123e4567-e89b-12d3-a456-426614174000";
        const mockResponse = {
            data: [{ id: "1", name: "Campus Filtrado" }],
            total: 1,
        } as unknown as PaginatedResult<CampusItem>;

        vi.mocked(useCaseDependencies.getAllCampuses.execute).mockResolvedValueOnce(
            mockResponse,
        );

        const { result } = renderHook(() => useCampusInfinite(institutionId), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(useCaseDependencies.getAllCampuses.execute).toHaveBeenCalledWith(
            { offset: 0, limit: 20 },
            institutionId,
        );
    });

    test("deve buscar a próxima página corretamente ao chamar fetchNextPage", async () => {
        const page1Response = {
            data: Array.from({ length: 20 }, (_, i) => ({
                id: `${i + 1}`,
                name: `Campus ${i + 1}`,
            })),
            total: 22,
        } as unknown as PaginatedResult<CampusItem>;

        const page2Response = {
            data: [
                { id: "21", name: "Campus 21" },
                { id: "22", name: "Campus 22" },
            ],
            total: 22,
        } as unknown as PaginatedResult<CampusItem>;

        vi.mocked(useCaseDependencies.getAllCampuses.execute)
            .mockResolvedValueOnce(page1Response)
            .mockResolvedValueOnce(page2Response);

        const { result } = renderHook(() => useCampusInfinite(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.hasNextPage).toBe(true);

        await result.current.fetchNextPage();

        await waitFor(() => expect(result.current.isFetchingNextPage).toBe(false));

        expect(useCaseDependencies.getAllCampuses.execute).toHaveBeenCalledWith(
            { offset: 20, limit: 20 },
            undefined,
        );

        expect(result.current.data?.pages).toHaveLength(2);
        expect(result.current.hasNextPage).toBe(false);
    });

    test("deve expor erro quando getAllCampuses.execute rejeitar", async () => {
        const error = new Error("Falha ao carregar campi");

        vi.mocked(useCaseDependencies.getAllCampuses.execute).mockRejectedValueOnce(
            error,
        );

        const { result } = renderHook(() => useCampusInfinite(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isError).toBe(true));

        expect(result.current.error).toBe(error);
    });
});