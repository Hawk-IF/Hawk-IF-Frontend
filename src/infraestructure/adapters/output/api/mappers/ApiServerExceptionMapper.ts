import { ServerUnavailableException } from "../exceptions/ServerUnavailableException";

// Application
import { ExternalServiceUnavailableException } from "@application/exceptions/ExternalServiceUnavailableException";

// Mappers
import { type IExceptionMapper } from "./IExceptionMapper";

class ApiServerExceptionMapper implements IExceptionMapper {
    supports(error: unknown): boolean {
        return error instanceof ServerUnavailableException;
    }

    map(error: unknown): Error {
        if (!(error instanceof ServerUnavailableException)) {
            throw error;
        }

        return new ExternalServiceUnavailableException(
            error.message,
            { cause: error },
        );
    }
}

export default ApiServerExceptionMapper;