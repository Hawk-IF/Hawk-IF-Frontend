export enum TErrorCodes {
  ERR_VALIDATOR = "ERR_VALIDATOR",
  ERR_VALUE_OBJECT = "ERR_VALUE_OBJECT",
}

abstract class BaseException extends Error {
  constructor(
    message: string,
    protected readonly _errorCode: TErrorCodes,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = new.target.name;
    this._errorCode = _errorCode;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  get errorCode(): TErrorCodes {
    return this._errorCode;
  }
}

export default BaseException;
