import { describe, test, expect } from "vitest";

// Entities
import BaseEntity from "@domain/entities/BaseEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

class FakeBaseEntity extends BaseEntity {
    static create<T extends FakeBaseEntity>(
        this: new () => T,
    ): T {
        const instance = new this();
        const uuid = new UUID(crypto.randomUUID());

        instance._id = uuid;

        return instance;
    }

    setCreatedAt(value: Date): void {
        this.created_at = value;
    }

    setUpdatedAt(value: Date): void {
        this.updated_at = value;
    }

    setCreatedBy(value: UUID | null): void {
        this.created_by = value;
    }

    setUpdatedBy(value: UUID | null): void {
        this.updated_by = value;
    }
}

describe("BaseEntity", () => {
    describe("created_at", () => {
        test("deve lançar ValidatorException quando created_at for undefined", () => {
            const cleanEntity = FakeBaseEntity.create();

            expect(() => cleanEntity.setCreatedAt(undefined as unknown as Date)).toThrow();
        });

        test("deve lançar ValidatorException quando created_at for null", () => {
            const cleanEntity = FakeBaseEntity.create();

            expect(() => cleanEntity.setCreatedAt(null as unknown as Date)).toThrow();
        });

        test("deve lançar ValidatorException quando created_at estiver fora da janela de tempo permitida", () => {
            const entity = FakeBaseEntity.create();

            const dateOutsideWindow = new Date(Date.now() - 1001);

            expect(() => {
                entity.setCreatedAt(dateOutsideWindow);
            }).toThrow();
        });
    });

    describe("updated_at", () => {
        test("deve lançar ValidatorException quando ao definir com setter created_at for undefined", () => {
            const cleanEntity = FakeBaseEntity.create();

            expect(() => cleanEntity.setUpdatedAt(undefined as unknown as Date)).toThrow();
        });

        test("deve lançar ValidatorException quando ao definir com setter created_at for null", () => {
            const cleanEntity = FakeBaseEntity.create();

            expect(() => cleanEntity.setUpdatedAt(null as unknown as Date)).toThrow();
        });

        test("deve lançar ValidatorException quando ao definir com setter updated_at estiver fora da janela de tempo permitida", () => {
            const entity = FakeBaseEntity.create();

            const dateOutsideWindow = new Date(Date.now() - 1001);

            expect(() => {
                entity.setUpdatedAt(dateOutsideWindow);
            }).toThrow();
        });
    });

    describe("created_by", () => {
        test("deve lançar ValidatorException quando ao definir com setter created_at for undefined", () => {
            const cleanEntity = FakeBaseEntity.create();

            expect(() => cleanEntity.setCreatedBy(undefined as unknown as UUID)).toThrow();
        });
    });

    describe("updated_by", () => {
        test("deve lançar ValidatorException quando ao definir com setter created_at for undefined", () => {
            const cleanEntity = FakeBaseEntity.create();

            expect(() => cleanEntity.setUpdatedBy(undefined as unknown as UUID)).toThrow();
        });
    });
});
