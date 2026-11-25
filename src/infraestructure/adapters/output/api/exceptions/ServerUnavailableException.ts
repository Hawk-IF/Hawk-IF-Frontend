import BaseException, { TErrorCodes } from "./BaseException";

export class ServerUnavailableException extends BaseException {
  constructor(message = "Servidor indisponível.", options?: ErrorOptions) {
    super(message, TErrorCodes.ERR_SERVER_UNAVAILABLE, options);
  }
}
