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
import type { DevicesTypes } from "../enums/DevicesTypes";

class Device extends BaseEntity {
  private _name?: string;
  private _ip?: string;
  private _mask?: string;
  private _room_id?: UUID | null;
  private _campus_id?: UUID;
  private _type?: DevicesTypes;

  public static create<T extends Device>(
    this: new () => T,
    name: string,
    ip: string,
    mask: string,
    room_id: UUID | null,
    campus_id: UUID,
    type: DevicesTypes,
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
    instance.ip = ip;
    instance.mask = mask;
    instance.room_id = room_id;
    instance.campus_id = campus_id;
    instance.type = type;

    return instance;
  }

  public static reconstruct<T extends Device>(
    this: new () => T,
    id?: UUID,
    name?: string,
    ip?: string,
    mask?: string,
    room_id?: UUID | null,
    campus_id?: UUID,
    type?: DevicesTypes,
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
    instance._ip = ip;
    instance._mask = mask;
    instance._room_id = room_id;
    instance._campus_id = campus_id;
    instance._type = type;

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

  get ip(): string | undefined {
    return this._ip;
  }

  private set ip(new_ip: string) {
    const notUndefinedValidate = notUndefinedValidator.validate("ip", new_ip);
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("ip", new_ip);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._ip = new_ip;
  }

  get mask(): string | undefined {
    return this._mask;
  }

  private set mask(new_mask: string) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "mask",
      new_mask,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("mask", new_mask);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._mask = new_mask;
  }

  get room_id(): UUID | null | undefined {
    return this._room_id;
  }

  private set room_id(new_room_id: UUID | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "room_id",
      new_room_id,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._room_id = new_room_id;
  }

  get campus_id(): UUID | undefined {
    return this._campus_id;
  }

  private set campus_id(new_campus_id: UUID) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "campus_id",
      new_campus_id,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate(
      "campus_id",
      new_campus_id,
    );
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._campus_id = new_campus_id;
  }

  get type(): DevicesTypes | undefined {
    return this._type;
  }

  private set type(new_type: DevicesTypes) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "type",
      new_type,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("type", new_type);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._type = new_type;
  }
}

export default Device;
