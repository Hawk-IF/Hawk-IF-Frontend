export enum TErrorCodes {
  ERR_SESSION_EXPIRED = "ERR_SESSION_EXPIRED",
  ERR_ACCESS_DENIED = "ERR_ACCESS_DENIED",
  ERR_RESOURCE_NOT_FOUND = "ERR_RESOURCE_NOT_FOUND",
  ERR_CONFLICT = "ERR_CONFLICT",
}

abstract class BaseException extends Error {
  constructor(
    message: string,
    protected readonly _errorCode: TErrorCodes,
    options?: ErrorOptions,
  ) {
    super(message, options);

    this.name = new.target.name;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  get errorCode(): TErrorCodes {
    return this._errorCode;
  }
}

export default BaseException;
