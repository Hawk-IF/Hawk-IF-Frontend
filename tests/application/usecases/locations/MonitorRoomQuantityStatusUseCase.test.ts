import { describe, test, expect, vi } from "vitest";

import MonitorRoomQuantityStatusUseCase from "@application/usecases/locations/MonitorRoomQuantityStatusUseCase";
import type { ISseRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import type { SseCallbacks } from "@application/ports/shared/Sse";

type RoomQuantity = {
    Free: number;
    Used: number;
    Inaccessible: number;
};

describe("MonitorRoomQuantityStatusUseCase", () => {
    const callbacks: SseCallbacks<RoomQuantity> = {
        onMessage: vi.fn(),
        onError: vi.fn(),
    };

    test("deve iniciar o monitoramento da quantidade de salas", () => {
        const disconnect = vi.fn();

        const repository: Pick<ISseRoomRepository, "quantityByStatus"> = {
            quantityByStatus: vi.fn().mockReturnValue(disconnect),
        };

        const useCase = new MonitorRoomQuantityStatusUseCase(
            repository as ISseRoomRepository,
        );

        const result = useCase.execute(callbacks);

        expect(repository.quantityByStatus).toHaveBeenCalledOnce();
        expect(repository.quantityByStatus).toHaveBeenCalledWith(callbacks);
        expect(result).toBe(disconnect);
    });

    test("deve retornar a função de desconexão fornecida pelo repositório", () => {
        const disconnect = vi.fn();

        const repository: Pick<ISseRoomRepository, "quantityByStatus"> = {
            quantityByStatus: vi.fn().mockReturnValue(disconnect),
        };

        const useCase = new MonitorRoomQuantityStatusUseCase(
            repository as ISseRoomRepository,
        );

        expect(useCase.execute(callbacks)).toBe(disconnect);
    });
});