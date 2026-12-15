import BaseValueObject from "./BaseValueObject";

class Registration extends BaseValueObject<string, string> {
  protected _brand: string = "REGISTRATION";

  protected validate(value: string): string | void {
    const rgx = new RegExp("^\\d+$");

    if (!rgx.test(value))
      return `O valor '${value}' não é um Registration válido.`;
  }
}

export default Registration;
