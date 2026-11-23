export enum TErrorCodes {
    ERR_UNAUTHORIZED = "ERR_UNAUTHORIZED",
    ERR_FORBIDDEN = "ERR_FORBIDDEN",
    ERR_RESOURCE_NOT_FOUND = "ERR_RESOURCE_NOT_FOUND",
    ERR_CONFLICT = "ERR_CONFLICT",
    ERR_EXTERNAL_SERVICE_UNAVAILABLE = "ERR_EXTERNAL_SERVICE_UNAVAILABLE",
    ERR_EXTERNAL_SERVICE_ERROR = "ERR_EXTERNAL_SERVICE_ERROR",
}
abstract class BaseException extends Error {
    constructor(
        name: string,
        message: string,
        protected readonly _errorCode: TErrorCodes,
        options?: ErrorOptions,
    ) {
        super(message, options);

        this.name = name;

        Object.setPrototypeOf(this, new.target.prototype);
    }

    get errorCode(): TErrorCodes {
        return this._errorCode;
    }
}

export default BaseException;