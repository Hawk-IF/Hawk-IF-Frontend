import BaseException, { TErrorCodes } from "./BaseException";

export class ConflictException extends BaseException {
    constructor(
        message = "O recurso apresenta um conflito com o estado atual.",
        options?: ErrorOptions,
    ) {
        super(
            "ConflictException",
            message,
            TErrorCodes.ERR_CONFLICT,
            options,
        );
    }
}