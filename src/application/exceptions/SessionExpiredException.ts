import BaseException, { TErrorCodes } from "./BaseException";

export class SessionExpiredException extends BaseException {
  constructor(
    message = "Sua sessão expirou. Faça login novamente para continuar.",
    options?: ErrorOptions,
  ) {
    super(message, TErrorCodes.ERR_SESSION_EXPIRED, options);
  }
}
