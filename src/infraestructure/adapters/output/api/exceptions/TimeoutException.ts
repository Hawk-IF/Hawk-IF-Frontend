import BaseException, { TErrorCodes } from "./BaseException";

export class TimeoutException extends BaseException {
    constructor(
        message = "Tempo de requisição esgotado.",
        options?: ErrorOptions,
    ) {
        super(
            "TimeoutException",
            message,
            TErrorCodes.ERR_TIMEOUT,
            options,
        );
    }
}