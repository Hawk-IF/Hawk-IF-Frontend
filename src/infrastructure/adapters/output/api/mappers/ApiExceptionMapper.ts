import { ApiException } from "../exceptions/ApiException";

// Application
import { SessionExpiredException } from "@/src/application/exceptions/SessionExpiredException";
import { AccessDeniedException } from "@/src/application/exceptions/AccessDeniedException";
import { ResourceNotFoundException } from "@application/exceptions/ResourceNotFoundException";
import { ConflictException } from "@application/exceptions/ConflictException";

// Mappers
import { type IExceptionMapper } from "./IExceptionMapper";

class ApiExceptionMapper implements IExceptionMapper {
  supports(error: unknown): boolean {
    return error instanceof ApiException;
  }

  map(error: unknown): Error {
    if (!(error instanceof ApiException)) {
      throw error;
    }

    const options: ErrorOptions = { cause: error };

    switch (error.status) {
      case 401:
        return new SessionExpiredException(undefined, options);

      case 403:
        return new AccessDeniedException(undefined, options);

      case 404:
        return new ResourceNotFoundException(undefined, options);

      case 409:
        return new ConflictException(undefined, options);

      default:
        return error;
    }
  }
}

export default ApiExceptionMapper;
