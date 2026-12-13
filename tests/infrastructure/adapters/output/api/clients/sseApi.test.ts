
import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";

import { fetchEventSource } from "@microsoft/fetch-event-source";
import type { EventSourceMessage } from "@microsoft/fetch-event-source";

import { Settings } from "@infra/config/Settings";
import { sseApi } from "@api/clients/sseApi";

import { NetworkException } from "@api/exceptions/NetworkException";
import { ApiException } from "@api/exceptions/ApiException";
import { ServerUnavailableException } from "@api/exceptions/ServerUnavailableException";

vi.mock("@microsoft/fetch-event-source", () => ({
    fetchEventSource: vi.fn(),
}));

const mockFetchEventSource = vi.mocked(fetchEventSource);

type TestDto = {
    quantity: number;
};

function createCallbacks() {
    return {
        onMessage: vi.fn(),
        onError: vi.fn(),
    };
}

function createResponse(
    status = 200,
    contentType = "text/event-stream"
) {
    return {
        status,
        ok: status >= 200 && status < 300,
        headers: {
            get: vi.fn().mockReturnValue(contentType),
        },
    } as unknown as Response;
}

describe("sseApi", () => {
    const client = new sseApi();

    beforeEach(() => {
        vi.clearAllMocks();
        mockFetchEventSource.mockResolvedValue(undefined);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    test("deve configurar a conexão SSE corretamente", () => {
        const callbacks = createCallbacks();

        const disconnect = client.connect<TestDto>(
            "/rooms/quantity",
            { method: "GET" },
            callbacks
        );

        expect(mockFetchEventSource).toHaveBeenCalledOnce();

        const [url, options] = mockFetchEventSource.mock.calls[0];

        expect(url).toBe(`${Settings.API_URL}/rooms/quantity`);
        expect(options.method).toBe("GET");
        expect(options.credentials).toBe("include");
        expect(options.signal).toBeInstanceOf(AbortSignal);

        disconnect();

        expect(options.signal?.aborted).toBe(true);
    });

    test("deve aceitar uma conexão com resposta SSE válida", async () => {
        const callbacks = createCallbacks();

        client.connect<TestDto>("/rooms/quantity", {}, callbacks);

        const options = mockFetchEventSource.mock.calls[0][1];

        await options.onopen?.(createResponse());

        expect(callbacks.onError).not.toHaveBeenCalled();
    });

    test.each([502, 503, 504])(
        "deve lançar ServerUnavailableException quando o servidor retornar %i",
        async (status) => {
            const callbacks = createCallbacks();

            client.connect<TestDto>("/rooms/quantity", {}, callbacks);

            const options = mockFetchEventSource.mock.calls[0][1];

            await expect(
                options.onopen?.(createResponse(status))
            ).rejects.toBeInstanceOf(ServerUnavailableException);
        }
    );

    test("deve lançar ApiException quando a resposta HTTP não for bem-sucedida", async () => {
        const callbacks = createCallbacks();

        client.connect<TestDto>("/rooms/quantity", {}, callbacks);

        const options = mockFetchEventSource.mock.calls[0][1];

        await expect(
            options.onopen?.(createResponse(401))
        ).rejects.toBeInstanceOf(ApiException);
    });

    test("deve rejeitar uma resposta que não seja SSE", async () => {
        const callbacks = createCallbacks();

        client.connect<TestDto>("/rooms/quantity", {}, callbacks);

        const options = mockFetchEventSource.mock.calls[0][1];

        await expect(
            options.onopen?.(createResponse(200, "application/json"))
        ).rejects.toThrow("O servidor retornou uma resposta SSE inválida.");
    });

    test("deve processar mensagens SSE válidas e ignorar mensagens vazias", () => {
        const callbacks = createCallbacks();

        client.connect<TestDto>("/rooms/quantity", {}, callbacks);

        const options = mockFetchEventSource.mock.calls[0][1];

        options.onmessage?.({
            data: JSON.stringify({ quantity: 10 }),
        } as EventSourceMessage);

        options.onmessage?.({
            data: "",
        } as EventSourceMessage);

        expect(callbacks.onMessage).toHaveBeenCalledOnce();
        expect(callbacks.onMessage).toHaveBeenCalledWith({ quantity: 10 });
    });

    test("deve notificar onError quando não conseguir interpretar uma mensagem", () => {
        const callbacks = createCallbacks();

        client.connect<TestDto>("/rooms/quantity", {}, callbacks);

        const options = mockFetchEventSource.mock.calls[0][1];

        options.onmessage?.({
            data: "{json inválido",
        } as EventSourceMessage);

        expect(callbacks.onMessage).not.toHaveBeenCalled();
        expect(callbacks.onError).toHaveBeenCalledOnce();
        expect(callbacks.onError).toHaveBeenCalledWith(expect.any(Error));
    });

    test("deve notificar NetworkException quando ocorrer erro na conexão", () => {
        const callbacks = createCallbacks();

        client.connect<TestDto>("/rooms/quantity", {}, callbacks);

        const options = mockFetchEventSource.mock.calls[0][1];

        options.onerror?.(new Error("Falha de conexão"));

        expect(callbacks.onError).toHaveBeenCalledOnce();
        expect(callbacks.onError).toHaveBeenCalledWith(
            expect.any(NetworkException)
        );
    });
});
