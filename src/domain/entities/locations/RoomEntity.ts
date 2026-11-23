// Entities
import BaseEntity from "../BaseEntity";

// Exceptions
import ValidatorException from "../../exceptions/ValidatorException";

// Validators
import notNullValidator from "../../validators/NotNullValidator";

// Value Objects
import UUID from "../../valueObjects/UUID";

// Enuns
import { RoomsStatus } from "../enums/RoomsStatus";
import { RoomsTypes } from "../enums/RoomsTypes";

class Room extends BaseEntity {
    private _name!: string;
    private _floor_id!: UUID;
    private _number!: number;
    private _status!: RoomsStatus;
    private _type!: RoomsTypes;
    private _capacity!: number | null;

    public static create<T extends Room>(
        this: new () => T,
        name: string,
        floor_id: UUID,
        number: number,
        status: RoomsStatus | undefined,
        type: RoomsTypes | undefined,
        capacity: number,
        created_by: UUID | null,
        updated_by: UUID | null,
    ): T {
        const instance = new this()
        const uuid = new UUID(crypto.randomUUID())

        const dateNow = new Date()

        instance._id = uuid
        instance.created_at = dateNow;
        instance.updated_at = dateNow;
        instance.created_by = created_by;
        instance.updated_by = updated_by;
        instance.name = name;
        instance.floor_id = floor_id;
        instance.number = number;
        instance.status = status ?? RoomsStatus.INACCESSIBLE;
        instance.type = type ?? RoomsTypes.CLASSROOM;
        instance.capacity = capacity;

        return instance;
    }

    public static reconstruct<T extends Room>(
        this: new () => T,
        id: UUID,
        name: string,
        floor_id: UUID,
        number: number,
        status: RoomsStatus,
        type: RoomsTypes,
        capacity: number,
        created_at: Date,
        updated_at: Date,
        created_by: UUID | null,
        updated_by: UUID | null,
    ): T {
        const instance = new this();

        instance._id = id;
        instance._created_at = created_at;
        instance._updated_at = updated_at;
        instance._created_by = created_by;
        instance._updated_by = updated_by;
        instance._name = name;
        instance._floor_id = floor_id;
        instance._number = number;
        instance._status = status;
        instance._type = type;
        instance._capacity = capacity;

        return instance;
    }

    get name(): string {
        return this._name;
    }

    private set name(new_name: string) {
        const notNullValidate = notNullValidator.validate("name", new_name);
        if (notNullValidate) throw new ValidatorException([notNullValidate]);

        this._name = new_name;
    }

    get floor_id(): UUID {
        return this._floor_id;
    }

    private set floor_id(new_floor_id: UUID) {
        const notNullValidate = notNullValidator.validate("floor_id", new_floor_id);
        if (notNullValidate) throw new ValidatorException([notNullValidate]);

        this._floor_id = new_floor_id;
    }

    get number(): number {
        return this._number;
    }

    private set number(new_number: number) {
        const notNullValidate = notNullValidator.validate("number", new_number);
        if (notNullValidate) throw new ValidatorException([notNullValidate]);

        this._number = new_number;
    }

    get status(): RoomsStatus {
        return this._status;
    }

    private set status(new_status: RoomsStatus) {
        this._status = new_status;
    }

    get type(): RoomsTypes {
        return this._type;
    }

    private set type(new_type: RoomsTypes) {
        this._type = new_type;
    }

    get capacity(): number | null {
        return this._capacity;
    }

    private set capacity(new_capacity: number | null) {
        this._capacity = new_capacity;
    }
}

export default Room;