import type { TErrorValidator } from "../exceptions/ValidatorException";
import BaseValidator from "./BaseValidator";

type EnumLike = Record<string, string | number>;

class EnumValidator extends BaseValidator {
  public validate(
    field: string,
    value: { enumObj: EnumLike; value: unknown },
  ): TErrorValidator | void {
    const { enumObj, value: enumValue } = value;

    const allowedValues = Object.values(enumObj).filter(
      (val): val is string | number =>
        (typeof val === "string" || typeof val === "number") &&
        typeof enumObj[val as string] !== "number",
    );

    if (
      (typeof enumValue !== "string" && typeof enumValue !== "number") ||
      !allowedValues.includes(enumValue)
    ) {
      const error: TErrorValidator = {
        field: field,
        message: `O campo '${field}' possui um valor inválido. Valores permitidos: ${allowedValues.join(", ")}.`,
      };

      return error;
    }
  }
}

const enumValidator = new EnumValidator();

export default enumValidator;
