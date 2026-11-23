import BaseException, { TErrorCodes } from "./BaseException";

export class ApiException extends BaseException {
    public readonly status: number;

    constructor(
        message: string,
        status: number,
        options?: ErrorOptions
    ) {
        super(
            "ApiException",
            message,
            TErrorCodes.ERR_API,
            options,
        );

        this.status = status;
    }
}