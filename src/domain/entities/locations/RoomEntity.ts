// Entities
import BaseEntity from "../BaseEntity";

// Exceptions
import ValidatorException from "../../exceptions/ValidatorException";

// Validators
import notNullValidator from "../../validators/NotNullValidator";
import notUndefinedValidator from "../../validators/NotUndefinedValidator";

// Value Objects
import UUID from "../../valueObjects/UUID";

// Enums
import { RoomsStatus } from "../enums/RoomsStatus";
import { RoomsTypes } from "../enums/RoomsTypes";

class Room extends BaseEntity {
  private _name?: string;
  private _description?: string | null;
  private _floor_id?: UUID;
  private _number?: number;
  private _status?: RoomsStatus;
  private _type?: RoomsTypes;
  private _capacity?: number | null;

  public static create<T extends Room>(
    this: new () => T,
    name: string,
    description: string | null,
    floor_id: UUID,
    number: number,
    status: RoomsStatus = RoomsStatus.INACCESSIBLE,
    type: RoomsTypes = RoomsTypes.CLASSROOM,
    capacity: number | null,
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
    instance.name = name;
    instance.description = description;
    instance.floor_id = floor_id;
    instance.number = number;
    instance.status = status;
    instance.type = type;
    instance.capacity = capacity;

    return instance;
  }

  public static reconstruct<T extends Room>(
    this: new () => T,
    id?: UUID,
    name?: string,
    description?: string | null,
    floor_id?: UUID,
    number?: number,
    status?: RoomsStatus,
    type?: RoomsTypes,
    capacity?: number | null,
    created_at?: Date,
    updated_at?: Date,
    created_by?: UUID | null,
    updated_by?: UUID | null,
  ): T {
    const instance = new this();

    instance._id = id;
    instance._created_at = created_at;
    instance._updated_at = updated_at;
    instance._created_by = created_by;
    instance._updated_by = updated_by;
    instance._name = name;
    instance._description = description;
    instance._floor_id = floor_id;
    instance._number = number;
    instance._status = status;
    instance._type = type;
    instance._capacity = capacity;

    return instance;
  }

  get name(): string | undefined {
    return this._name;
  }

  private set name(new_name: string) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "name",
      new_name,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("name", new_name);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._name = new_name;
  }

  get description(): string | null | undefined {
    return this._description;
  }

  private set description(new_description: string | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "description",
      new_description,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._description = new_description;
  }

  get floor_id(): UUID | undefined {
    return this._floor_id;
  }

  private set floor_id(new_floor_id: UUID) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "floor_id",
      new_floor_id,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("floor_id", new_floor_id);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._floor_id = new_floor_id;
  }

  get number(): number | undefined {
    return this._number;
  }

  private set number(new_number: number) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "number",
      new_number,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("number", new_number);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._number = new_number;
  }

  get status(): RoomsStatus | undefined {
    return this._status;
  }

  private set status(new_status: RoomsStatus) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "status",
      new_status,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._status = new_status;
  }

  get type(): RoomsTypes | undefined {
    return this._type;
  }

  private set type(new_type: RoomsTypes) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "type",
      new_type,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._type = new_type;
  }

  get capacity(): number | null | undefined {
    return this._capacity;
  }

  private set capacity(new_capacity: number | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "capacity",
      new_capacity,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._capacity = new_capacity;
  }
}

export default Room;
