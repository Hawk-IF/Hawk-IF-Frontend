import { describe, test, expect, beforeEach } from "vitest";

// Entities
import User from "@/src/domain/entities/access/UserEntity";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";
import Email from "@/src/domain/valueObjects/Email";

// Mocks
import {
    makeUserData,
    makeUserCreateArgs,
    makeUserReconstructArgs
} from "./UserEntity.mock";

describe("User", () => {
    let userCreate: User;
    let userReconstruct: User;

    beforeEach(() => {
        userCreate = User.create(...makeUserCreateArgs());
        userReconstruct = User.reconstruct(...makeUserReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de User", () => {
            expect(userCreate).toBeInstanceOf(User);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedUserData = makeUserData();

            expect(userCreate.id).toBeInstanceOf(UUID);
            expect(userCreate.created_at).toBeInstanceOf(Date);
            expect(userCreate.updated_at).toBeInstanceOf(Date);
            expect(userCreate.created_by).toEqual(expectedUserData.created_by);
            expect(userCreate.updated_by).toEqual(expectedUserData.updated_by);
            expect(userCreate.name).toBe(expectedUserData.name);
            expect(userCreate.photo_url).toBe(expectedUserData.photo_url);
            expect(userCreate.registration).toBe(expectedUserData.registration);
            expect(userCreate.email).toEqual(expectedUserData.email);
            expect(userCreate.campus_id).toEqual(expectedUserData.campus_id);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(userCreate.created_at).toBe(userCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de User", () => {
            expect(userReconstruct).toBeInstanceOf(User);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedUserData = makeUserData();

            expect(userReconstruct.id).toEqual(expectedUserData.id);
            expect(userReconstruct.created_at).toEqual(expectedUserData.created_at);
            expect(userReconstruct.updated_at).toEqual(expectedUserData.updated_at);
            expect(userReconstruct.created_by).toEqual(expectedUserData.created_by);
            expect(userReconstruct.updated_by).toEqual(expectedUserData.updated_by);
            expect(userReconstruct.name).toBe(expectedUserData.name);
            expect(userReconstruct.photo_url).toBe(expectedUserData.photo_url);
            expect(userReconstruct.registration).toBe(expectedUserData.registration);
            expect(userReconstruct.email).toEqual(expectedUserData.email);
            expect(userReconstruct.campus_id).toEqual(expectedUserData.campus_id);
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = "Novo nome";

            const user = User.create(
                ...makeUserCreateArgs({ name })
            );

            expect(user.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                User.create(...makeUserCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                User.create(
                    ...makeUserCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        name: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("photo_url", () => {
        test("deve definir photo_url durante a criação da entidade", () => {
            const photo_url = "https://exemplo.com/nova-foto.png";

            const user = User.create(
                ...makeUserCreateArgs({ photo_url })
            );

            expect(user.photo_url).toBe(photo_url);
        });

        test("deve lançar ValidatorException quando photo_url for undefined", () => {
            expect(() => {
                User.create(...makeUserCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    photo_url: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve aceitar photo_url como null", () => {
            const user = User.create(
                ...makeUserCreateArgs({ photo_url: null })
            );

            expect(user.photo_url).toBeNull();
        });
    });

    describe("registration", () => {
        test("deve definir registration durante a criação da entidade", () => {
            const registration = "202610450099";

            const user = User.create(
                ...makeUserCreateArgs({ registration })
            );

            expect(user.registration).toBe(registration);
        });

        test("deve lançar ValidatorException quando registration for undefined", () => {
            expect(() => {
                User.create(...makeUserCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    registration: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });
    });

    describe("email", () => {
        test("deve definir email durante a criação da entidade", () => {
            const email = new Email("novo.email@academico.edu.br");

            const user = User.create(
                ...makeUserCreateArgs({ email })
            );

            expect(user.email).toBe(email);
        });

        test("deve lançar ValidatorException quando email for undefined", () => {
            expect(() => {
                User.create(...makeUserCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    email: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando email for null", () => {
            expect(() => {
                User.create(
                    ...makeUserCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        email: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("campus_id", () => {
        test("deve definir campus_id durante a criação da entidade", () => {
            const campus_id = new UUID("550e8400-e29b-41d4-a716-446655440000");

            const user = User.create(
                ...makeUserCreateArgs({ campus_id })
            );

            expect(user.campus_id).toBe(campus_id);
        });

        test("deve lançar ValidatorException quando campus_id for undefined", () => {
            expect(() => {
                User.create(...makeUserCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    campus_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando campus_id for null", () => {
            expect(() => {
                User.create(
                    ...makeUserCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        campus_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });
});
