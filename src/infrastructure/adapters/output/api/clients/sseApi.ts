import {
  fetchEventSource,
  type FetchEventSourceInit,
} from "@microsoft/fetch-event-source";

import { Settings } from "@infra/config/Settings";

import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";

import { NetworkException } from "@api/exceptions/NetworkException";
import { ApiException } from "@api/exceptions/ApiException";
import { ServerUnavailableException } from "@api/exceptions/ServerUnavailableException";

export class sseApi {
  connect<TDto>(
    url: string,
    options: Omit<
      FetchEventSourceInit,
      "onmessage" | "onopen" | "onerror" | "signal"
    >,
    callbacks: SseCallbacks<TDto>,
  ): SseDisconnect {
    const controller = new AbortController();

    void fetchEventSource(`${Settings.API_URL}${url}`, {
      ...options,
      credentials: "include",
      signal: controller.signal,

      onopen: async (response) => {
        if ([502, 503, 504].includes(response.status)) {
          throw new ServerUnavailableException();
        }

        if (!response.ok) {
          throw new ApiException(
            "Ocorreu um erro na comunicação com o servidor.",
            response.status,
          );
        }

        const contentType = response.headers.get("content-type");

        if (!contentType?.includes("text/event-stream")) {
          throw new Error("O servidor retornou uma resposta SSE inválida.");
        }
      },
      onmessage: (event) => {
        if (!event.data) return;

        let dto: TDto;

        try {
          dto = JSON.parse(event.data) as TDto;
        } catch (error) {
          callbacks.onError(
            error instanceof Error
              ? error
              : new Error("Erro ao interpretar mensagem SSE."),
          );
          return;
        }

        callbacks.onMessage(dto);
      },

      onerror: (error) => {
        const isOffline = typeof navigator !== "undefined" && !navigator.onLine;

        callbacks.onError(
          new NetworkException(
            isOffline
              ? "Sem conexão com a internet."
              : "Não foi possível conectar ao servidor.",
            { cause: error },
          ),
        );
      },
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) {
        callbacks.onError(
          error instanceof Error ? error : new Error("Erro na conexão SSE."),
        );
      }
    });

    return () => controller.abort();
  }
}
