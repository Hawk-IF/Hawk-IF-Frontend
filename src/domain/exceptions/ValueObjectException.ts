import BaseException, { TErrorCodes } from "./BaseException";

class ValueObjectException extends BaseException {
    constructor (
        message: string = "O valor fornecido não é válido",
        options?: ErrorOptions,
    ) {
        super(
            "ValueObjectException",
            message,
            TErrorCodes.ERR_VALUE_OBJECT,
            options
        )
    }
}

export default ValueObjectException