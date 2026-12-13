import { sseApi } from "@api/clients/sseApi";
import type ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";
import type {
  SseCallbacks,
  SseDisconnect,
} from "@/src/application/ports/shared/Sse";

export abstract class BaseSseRepository {
  constructor(
    protected readonly sseClient: sseApi,
    protected readonly exceptionMapper: ExceptionMapperFactory,
  ) {}

  protected handleConnection<TDto>(
    url: string,
    callbacks: SseCallbacks<TDto>,
  ): SseDisconnect {
    return this.sseClient.connect<TDto>(
      url,
      {
        method: "GET",
      },
      {
        onMessage: callbacks.onMessage,
        onError: (error) => {
          callbacks.onError(this.exceptionMapper.create(error));
        },
      },
    );
  }
}
