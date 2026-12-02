import BaseException, { TErrorCodes } from "./BaseException";

export class NetworkException extends BaseException {
  constructor(message = "Erro de conexão.", options?: ErrorOptions) {
    super(message, TErrorCodes.ERR_NETWORK, options);
  }
}
