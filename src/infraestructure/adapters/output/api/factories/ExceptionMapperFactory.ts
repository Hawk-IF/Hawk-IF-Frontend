import { type IExceptionMapper } from "../mappers/IExceptionMapper";

class ExceptionMapperFactory {
    constructor(private readonly mappers: IExceptionMapper[]) {}

    create(error: unknown): Error {
        const mapper = this.mappers.find((item) => item.supports(error));

        if (mapper) {
            return mapper.map(error);
        }

        if (error instanceof Error) {
            return error;
        }

        return new Error("Ocorreu um erro inesperado.", {
            cause: error,
        });
    }
}

export default ExceptionMapperFactory