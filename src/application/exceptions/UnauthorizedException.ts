import BaseException, { TErrorCodes } from "./BaseException";

export class UnauthorizedException extends BaseException {
    constructor(
        message = "Usuário não autenticado.",
        options?: ErrorOptions,
    ) {
        super(
            "UnauthorizedException",
            message,
            TErrorCodes.ERR_UNAUTHORIZED,
            options
        );
    }
}