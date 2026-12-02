import { describe, test, expect, vi, afterEach } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "@/tests/server";

// Axios
import { AxiosError } from "axios";

// Infra
import { mainApi } from "@api/clients/mainApi";
import { Settings } from "@infra/config/Settings";

// Exceptions
import { NetworkException } from "@api/exceptions/NetworkException";
import { TimeoutException } from "@api/exceptions/TimeoutException";
import { ServerUnavailableException } from "@api/exceptions/ServerUnavailableException";
import { ApiException } from "@api/exceptions/ApiException";

const TEST_ENDPOINT = "/test-endpoint"
const TEST_URL = `${Settings.API_URL}${TEST_ENDPOINT}`;

describe("mainApi Interceptor", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    describe("Sucesso", () => {
        test("deve retornar a resposta normalmente quando a requisição for bem-sucedida",
            async () => {
                server.use(
                    http.get(TEST_URL, () => {
                        return HttpResponse.json({ ok: true }, { status: 200 });
                    }),
                );

                const response = await mainApi.get(TEST_ENDPOINT);

                expect(response.status).toBe(200);
                expect(response.data).toEqual({ ok: true });
            });
    });

    describe("Erros não relacionados ao Axios", () => {
        test("deve repassar o erro original sem modificações quando não for um AxiosError",
            async () => {
                const customError = new Error("Erro inesperado de runtime");

                await expect(
                    mainApi.get(TEST_ENDPOINT, {
                        adapter: () => Promise.reject(customError),
                    }),
                ).rejects.toBe(customError);
            });
    });

    describe("Erros de rede e conexão (sem resposta do servidor)", () => {
        test("deve lançar NetworkException com mensagem de offline quando code for ERR_NETWORK e navigator.onLine for false",
            async () => {
                vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
                server.use(
                    http.get(TEST_URL, () => HttpResponse.error()),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toThrow(
                    new NetworkException("Sem conexão com a internet."),
                );
            });

        test("deve lançar NetworkException com mensagem de falha ao conectar quando code for ERR_NETWORK e navigator.onLine for true",
            async () => {
                vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
                server.use(
                    http.get(TEST_URL, () => HttpResponse.error()),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toThrow(
                    new NetworkException("Não foi possível conectar ao servidor."),
                );
            });

        test("deve lançar NetworkException com mensagem de falha ao conectar quando code for ERR_NETWORK e navigator for undefined",
            async () => {
                vi.stubGlobal("navigator", undefined);
                server.use(
                    http.get(TEST_URL, () => HttpResponse.error()),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toThrow(
                    new NetworkException("Não foi possível conectar ao servidor."),
                );
            });

        test("deve lançar TimeoutException quando code for ECONNABORTED",
            async () => {
                const abortedError = new AxiosError("Timeout", "ECONNABORTED");

                await expect(
                    mainApi.get(TEST_ENDPOINT, {
                        adapter: () => Promise.reject(abortedError),
                    }),
                ).rejects.toBeInstanceOf(TimeoutException);
            });

        test("deve lançar TimeoutException quando code for ETIMEDOUT",
            async () => {
                const timedOutError = new AxiosError("Timeout", "ETIMEDOUT");

                await expect(
                    mainApi.get(TEST_ENDPOINT, {
                        adapter: () => Promise.reject(timedOutError),
                    }),
                ).rejects.toBeInstanceOf(TimeoutException);
            });

        test("deve lançar NetworkException genérica quando não houver response e o code for desconhecido",
            async () => {
                const unknownNetworkError = new AxiosError("Socket hang up", "ECONNRESET");

                await expect(
                    mainApi.get(TEST_ENDPOINT, {
                        adapter: () => Promise.reject(unknownNetworkError),
                    }),
                ).rejects.toThrow(new NetworkException("Erro de conexão."));
            });
    });

    describe("Erros de indisponibilidade do servidor (502, 503, 504)", () => {
        test.each([502, 503, 504])("deve lançar ServerUnavailableException quando o status HTTP for %i",
            async (status) => {
                server.use(
                    http.get(TEST_URL, () => new HttpResponse(null, { status })),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toBeInstanceOf(
                    ServerUnavailableException,
                );
            });
    });

    describe("Erros da API (demais status HTTP)", () => {
        test("deve lançar ApiException com a mensagem retornada no corpo da resposta (data.message)",
            async () => {
                server.use(
                    http.get(TEST_URL, () => {
                        return HttpResponse.json(
                            { message: "Credenciais inválidas." },
                            { status: 401 },
                        );
                    }),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toBeInstanceOf(
                    ApiException,
                );
                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toMatchObject({
                    name: "ApiException",
                    message: "Credenciais inválidas.",
                    status: 401,
                });
            });

        test("deve lançar ApiException com mensagem padrão quando data.message não for uma string",
            async () => {
                server.use(
                    http.get(TEST_URL, () => {
                        return HttpResponse.json(
                            { message: ["Erro 1", "Erro 2"] },
                            { status: 400 },
                        );
                    }),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toBeInstanceOf(
                    ApiException,
                );
                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toMatchObject({
                    name: "ApiException",
                    message: "Ocorreu um erro inesperado.",
                    status: 400,
                });
            });

        test("deve lançar ApiException com mensagem padrão quando o corpo da resposta vier vazio",
            async () => {
                server.use(
                    http.get(TEST_URL, () => new HttpResponse(null, { status: 500 })),
                );

                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toBeInstanceOf(
                    ApiException,
                );
                await expect(mainApi.get(TEST_ENDPOINT)).rejects.toMatchObject({
                    name: "ApiException",
                    message: "Ocorreu um erro inesperado.",
                    status: 500,
                });
            });
    });
});
