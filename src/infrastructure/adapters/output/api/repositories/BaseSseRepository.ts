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

  protected handleConnection<TDto, TData>(
    url: string,
    callbacks: SseCallbacks<TData>,
    mapper: (dto: TDto) => TData,
  ): SseDisconnect {
    return this.sseClient.connect<TDto>(
      url,
      {
        method: "GET",
      },
      {
        onMessage: (data) => {
          callbacks.onMessage(mapper(data));
        },
        onError: (error) => {
          callbacks.onError(this.exceptionMapper.create(error));
        },
      },
    );
  }
}
