export enum TErrorCodes {
  ERR_API = "ERR_API",
  ERR_NETWORK = "ERR_NETWORK",
  ERR_TIMEOUT = "ERR_TIMEOUT",
  ERR_SERVER_UNAVAILABLE = "ERR_SERVER_UNAVAILABLE",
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
