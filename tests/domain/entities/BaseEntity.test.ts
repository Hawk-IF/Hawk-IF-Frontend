import { describe, test, expect } from "vitest";

// Entities
import BaseEntity from "@domain/entities/BaseEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

class FakeBaseEntity extends BaseEntity {
    static create<T extends FakeBaseEntity>(
        this: new () => T,
        created_by: UUID | null,
        updated_by: UUID | null,
    ): T {
        const instance = new this();
        const uuid = new UUID(crypto.randomUUID());

        const dateNow = new Date();

        instance._id = uuid;
        instance.created_at = dateNow;
        instance.updated_at = dateNow;
        instance.created_by = created_by;
        instance.updated_by = updated_by;

        return instance;
    }

    setCreatedAt(value: Date): void {
        this.created_at = value;
    }

    setUpdatedAt(value: Date): void {
        this.updated_at = value;
    }
}

describe("BaseEntity", () => {
    const user_uuid = new UUID(
        "6b791d45-9d81-416d-afb4-87eefe075f4f"
    );

    describe("created_at", () => {
        test("deve definir created_at durante a criação da entidade", () => {
            const cleanEntity = FakeBaseEntity.create(null, null);

            expect(cleanEntity.created_at).toBeInstanceOf(Date);
        });

        test("deve lançar ValidatorException quando created_at for null", () => {
            const entity = FakeBaseEntity.create(null, null);

            expect(() => {
                entity.setCreatedAt(null as unknown as Date);
            }).toThrow();
        });

        test("deve lançar ValidatorException quando created_at estiver fora da janela de tempo permitida", () => {
            const entity = FakeBaseEntity.create(null, null);

            const dateOutsideWindow = new Date(Date.now() - 1001);

            expect(() => {
                entity.setCreatedAt(dateOutsideWindow);
            }).toThrow();
        });
    });

    describe("updated_at", () => {
        test("deve definir updated_at durante a criação da entidade", () => {
            const cleanEntity = FakeBaseEntity.create(null, null);

            expect(cleanEntity.updated_at).toBeInstanceOf(Date);
        });

        test("deve lançar ValidatorException quando updated_at for null", () => {
            const entity = FakeBaseEntity.create(null, null);

            expect(() => {
                entity.setUpdatedAt(null as unknown as Date);
            }).toThrow();
        });

        test("deve lançar ValidatorException quando updated_at estiver fora da janela de tempo permitida", () => {
            const entity = FakeBaseEntity.create(null, null);

            const dateOutsideWindow = new Date(Date.now() - 1001);

            expect(() => {
                entity.setUpdatedAt(dateOutsideWindow);
            }).toThrow();
        });
    });

    describe("created_by", () => {
        test("deve definir created_by durante a criação da entidade", () => {
            const cleanEntity = FakeBaseEntity.create(user_uuid, null);

            expect(cleanEntity.created_by).toBe(user_uuid);
        });

        test("deve aceitar null em created_by durante a criação da entidade", () => {
            const cleanEntity = FakeBaseEntity.create(null, null);

            expect(cleanEntity.created_by).toBeNull();
        });
    });

    describe("updated_by", () => {
        test("deve definir updated_by durante a criação da entidade", () => {
            const cleanEntity = FakeBaseEntity.create(null, user_uuid);

            expect(cleanEntity.updated_by).toBe(user_uuid);
        });

        test("deve aceitar null em updated_by durante a criação da entidade", () => {
            const cleanEntity = FakeBaseEntity.create(null, null);

            expect(cleanEntity.updated_by).toBeNull();
        });
    });
});
