import { type AxiosInstance } from "axios";
import type ExceptionMapperFactory from "../factories/ExceptionMapperFactory";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";
import { ApiException } from "../exceptions/ApiException";

export abstract class BaseRepository {
  protected readonly MAX_LIMIT = 50;

  constructor(
    protected readonly api: AxiosInstance,
    protected readonly exceptionMapper: ExceptionMapperFactory,
  ) {}

  protected async handleRequest<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      throw this.exceptionMapper.create(error);
    }
  }

  protected async handleNullableRequest<T>(
    operation: () => Promise<T>,
  ): Promise<T | null> {
    try {
      return await this.handleRequest(operation);
    } catch (error) {
      if (error instanceof ApiException && error.status === 404) {
        return null;
      }

      throw error;
    }
  }

  protected async handlePaginatedRequest<T>(
    operation: (params: {
      offset: number;
      limit: number;
    }) => Promise<PaginatedResult<T>>,
    params: PaginationParams = {},
  ): Promise<PaginatedResult<T>> {
    const offset = Math.max(0, params.offset ?? 0);
    const requestedLimit = params.limit ?? this.MAX_LIMIT;
    const limit = Math.min(requestedLimit, this.MAX_LIMIT);

    return this.handleRequest(() => operation({ offset, limit }));
  }
}
