import { describe, test, expect } from "vitest";
import { PasswordStrongerValidator } from "@web/shared/utils/validators/PasswordStrongerValidator";

describe("PasswordStrongerValidator", () => {
  const expectedErrorMessage =
    "A senha informada não oferece um nível adequado de segurança. Escolha uma combinação mais forte e menos previsível.";

  test("deve retornar a própria senha quando ela atingir o score mínimo exigido", () => {
    const validateStrong = PasswordStrongerValidator.validate(3);
    const strongPassword = "Caval0-De-Troia!2026#Seguro";

    const result = validateStrong(strongPassword);

    expect(result).toBe(strongPassword);
  });

  test("deve lançar erro quando a senha for fraca ou previsível (score menor que minScore)", () => {
    const validateStrong = PasswordStrongerValidator.validate(3);

    expect(() => validateStrong("123456")).toThrow(expectedErrorMessage);
    expect(() => validateStrong("password")).toThrow(expectedErrorMessage);
    expect(() => validateStrong("qwerty123")).toThrow(expectedErrorMessage);
  });

  test("deve respeitar diferentes níveis de minScore configurados", () => {
    const validateLenient = PasswordStrongerValidator.validate(1);
    const validateStrict = PasswordStrongerValidator.validate(4);

    const mediumPassword = "test2020";

    expect(validateLenient(mediumPassword)).toBe(mediumPassword);
    expect(() => validateStrict(mediumPassword)).toThrow(expectedErrorMessage);
  });
});
