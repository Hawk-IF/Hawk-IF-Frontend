import { describe, test, expect, vi } from "vitest";

// Use Cases
import RegisterUseCase from "@/src/application/usecases/auth/RegisterUseCase";

// Ports
import { type IRegisterRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";
import ValueObjectException from "@/src/domain/exceptions/ValueObjectException";

// Value Objects
import Email from "@/src/domain/valueObjects/Email";
import UUID from "@/src/domain/valueObjects/UUID";

// Entities
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

describe("RegisterUseCase", () => {
    const validName = "Usuário Teste";
    const validEmail = "teste@email.com";
    const validPassword = "Password123";
    const validCampusId = "6b791d45-9d81-416d-afb4-87eefe075f4f";

    test("deve registrar o usuário com sucesso e retornar o usuário com seus grupos", async () => {
        const fakeUserGroup = {
            user: {
                name: "Usuário Teste"
            },
            groups: [
                { name: "VISITANTE" }
            ]
        } as unknown as { user: User, groups: Group[] };

        const repositoryMock: IRegisterRepository = {
            register: vi.fn().mockResolvedValue(fakeUserGroup),
        };

        const registerUseCase = new RegisterUseCase(repositoryMock);
        const result = await registerUseCase.execute(
            validName,
            validEmail,
            validPassword,
            validCampusId
        );

        expect(repositoryMock.register).toHaveBeenCalledTimes(1);
        expect(repositoryMock.register).toHaveBeenCalledWith(
            validName,
            expect.any(Email),
            validPassword,
            expect.any(UUID)
        );
        expect(result).toBe(fakeUserGroup);
    });

    test.each(["", "   "])(
        "deve lançar ValidatorException quando o nome for vazio ou apenas espaços ('%s')",
        async (invalidName) => {
            const repositoryMock: IRegisterRepository = {
                register: vi.fn(),
            };

            const registerUseCase = new RegisterUseCase(repositoryMock);

            await expect(
                registerUseCase.execute(invalidName, validEmail, validPassword, validCampusId)
            ).rejects.toThrow(ValidatorException);

            expect(repositoryMock.register).not.toHaveBeenCalled();
        }
    );

    test.each(["", "   "])(
        "deve lançar ValidatorException quando a senha for vazia ou apenas espaços ('%s')",
        async (invalidPassword) => {
            const repositoryMock: IRegisterRepository = {
                register: vi.fn(),
            };

            const registerUseCase = new RegisterUseCase(repositoryMock);

            await expect(
                registerUseCase.execute(validName, validEmail, invalidPassword, validCampusId)
            ).rejects.toThrow(ValidatorException);

            expect(repositoryMock.register).not.toHaveBeenCalled();
        }
    );

    test("deve lançar ValueObjectException quando o email for inválido", async () => {
        const repositoryMock: IRegisterRepository = {
            register: vi.fn(),
        };

        const registerUseCase = new RegisterUseCase(repositoryMock);

        await expect(
            registerUseCase.execute(validName, "email-invalido", validPassword, validCampusId)
        ).rejects.toThrow(ValueObjectException);

        expect(repositoryMock.register).not.toHaveBeenCalled();
    });

    test("deve lançar ValueObjectException quando o campus_id for um UUID inválido", async () => {
        const repositoryMock: IRegisterRepository = {
            register: vi.fn(),
        };

        const registerUseCase = new RegisterUseCase(repositoryMock);

        await expect(
            registerUseCase.execute(validName, validEmail, validPassword, "uuid-invalido")
        ).rejects.toThrow(ValueObjectException);

        expect(repositoryMock.register).not.toHaveBeenCalled();
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: IRegisterRepository = {
            register: vi.fn().mockRejectedValue(new Error("Erro ao registrar usuário")),
        };

        const registerUseCase = new RegisterUseCase(repositoryMock);

        await expect(
            registerUseCase.execute(validName, validEmail, validPassword, validCampusId)
        ).rejects.toThrow("Erro ao registrar usuário");
    });
});