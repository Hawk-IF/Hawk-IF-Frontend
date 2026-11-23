// infrastructure/adapters/output/api/repositories/BaseApiRepository.ts
import { type AxiosInstance } from "axios";
import type ExceptionMapperFactory from "../factories/ExceptionMapperFactory";

export abstract class BaseRepository {
    constructor(
        protected readonly api: AxiosInstance,
        protected readonly exceptionMapper: ExceptionMapperFactory,
    ) { }
}
