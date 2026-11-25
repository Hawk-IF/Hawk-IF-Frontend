import BaseException, { TErrorCodes } from "./BaseException";

export class ConflictException extends BaseException {
  constructor(
    message = "O recurso apresenta um conflito com o estado atual.",
    options?: ErrorOptions,
  ) {
    super(message, TErrorCodes.ERR_CONFLICT, options);
  }
}
