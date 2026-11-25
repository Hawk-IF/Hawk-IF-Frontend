import { type AxiosInstance } from "axios";
import type ExceptionMapperFactory from "../factories/ExceptionMapperFactory";

export abstract class BaseRepository {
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
}
