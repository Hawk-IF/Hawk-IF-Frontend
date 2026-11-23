import { NetworkException } from "../exceptions/NetworkException";
import { TimeoutException } from "../exceptions/TimeoutException";

// Application
import { ExternalServiceErrorException } from "@application/exceptions/ExternalServiceErrorException";

// Mappers
import { type IExceptionMapper } from "./IExceptionMapper";

class ApiNetworkExceptionMapper implements IExceptionMapper {
    supports(error: unknown): boolean {
        return (
            error instanceof NetworkException ||
            error instanceof TimeoutException
        );
    }

    map(error: unknown): Error {
        if (
            !(error instanceof NetworkException) &&
            !(error instanceof TimeoutException)
        ) {
            throw error;
        }

        return new ExternalServiceErrorException(
            error.message,
            { cause: error },
        );
    }
}

export default ApiNetworkExceptionMapper;