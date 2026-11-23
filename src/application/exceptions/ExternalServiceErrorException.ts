import BaseException, { TErrorCodes } from "./BaseException";

export class ExternalServiceErrorException extends BaseException {
    constructor(
        message = "Ocorreu um erro ao processar a solicitação no serviço externo.",
        options?: ErrorOptions,
    ) {
        super(
            "ExternalServiceErrorException",
            message,
            TErrorCodes.ERR_EXTERNAL_SERVICE_ERROR,
            options,
        );
    }
}