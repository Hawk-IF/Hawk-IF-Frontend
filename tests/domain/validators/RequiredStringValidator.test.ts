import { describe, test, expect } from "vitest";
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";

describe("requiredStringValidator", () => {
    test("caso o valor possua 1 ou mais caracteres não retorna erro", () => {
        const validateResult = requiredStringValidator.validate("password", "teste");

        expect(validateResult).toBeUndefined();
    });

    test("caso valor não possua nenhum caractere retorna erro", () => {
        const validateResult = requiredStringValidator.validate("password", "");

        expect(validateResult).toStrictEqual({
            field: "password",
            message: "O campo 'password' é obrigatório.",
        });
    });

    test("caso o valor possua apenas espaços em branco retorna erro", () => {
        const validateResult = requiredStringValidator.validate("password", "   ");

        expect(validateResult).toStrictEqual({
            field: "password",
            message: "O campo 'password' é obrigatório.",
        });
    });

    test.each([null, undefined, 123, {}, []])(
        "caso o valor não seja uma string (%s) retorna erro",
        (invalidValue) => {
            const validateResult = requiredStringValidator.validate("password", invalidValue);

            expect(validateResult).toStrictEqual({
                field: "password",
                message: "O campo 'password' é obrigatório.",
            });
        }
    );
});
