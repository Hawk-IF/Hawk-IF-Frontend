import BaseException, { TErrorCodes } from "./BaseException";

export class ExternalServiceUnavailableException extends BaseException {
    constructor(
        message = "O serviço externo está temporariamente indisponível.",
        options?: ErrorOptions,
    ) {
        super(
            "ExternalServiceUnavailableException",
            message,
            TErrorCodes.ERR_EXTERNAL_SERVICE_UNAVAILABLE,
            options,
        );
    }
}