import BaseException, { TErrorCodes } from "./BaseException";

export class ResourceNotFoundException extends BaseException {
    constructor(
        message = "Recurso não encontrado.",
        options?: ErrorOptions,
    ) {
        super(
            "ResourceNotFoundException",
            message,
            TErrorCodes.ERR_RESOURCE_NOT_FOUND,
            options
        );
    }
}