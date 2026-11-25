import BaseValidator from "./BaseValidator";
import { type TErrorValidator } from "../exceptions/ValidatorException";

class RequiredStringValidator extends BaseValidator {
  public validate(field: string, value: unknown): TErrorValidator | void {
    if (typeof value !== "string" || value.trim().length === 0) {
      return {
        field,
        message: `O campo '${field}' é obrigatório.`,
      };
    }
  }
}

const requiredStringValidator = new RequiredStringValidator();

export default requiredStringValidator;
