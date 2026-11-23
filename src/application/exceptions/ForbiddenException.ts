import BaseException, { TErrorCodes } from "./BaseException";

export class ForbiddenException extends BaseException {
    constructor(
        message = "Você não tem permissão para executar esta operação.",
        options?: ErrorOptions,
    ) {
        super(
            "ForbiddenException",
            message,
            TErrorCodes.ERR_FORBIDDEN,
            options
        );
    }
}