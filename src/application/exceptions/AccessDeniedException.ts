import BaseException, { TErrorCodes } from "./BaseException";

export class AccessDeniedException extends BaseException {
  constructor(
    message = "Você não tem permissão para executar esta operação.",
    options?: ErrorOptions,
  ) {
    super(message, TErrorCodes.ERR_ACCESS_DENIED, options);
  }
}
