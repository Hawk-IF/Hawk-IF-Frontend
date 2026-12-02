// Entities
import BaseEntity from "../BaseEntity";

// Exceptions
import ValidatorException from "../../exceptions/ValidatorException";

// Validators
import notNullValidator from "../../validators/NotNullValidator";
import notUndefinedValidator from "../../validators/NotUndefinedValidator";

// Value Objects
import UUID from "../../valueObjects/UUID";

class Event extends BaseEntity {
  private _name?: string;
  private _description?: string | null;
  private _scheduling_id?: UUID;

  public static create<T extends Event>(
    this: new () => T,
    name: string,
    description: string | null,
    scheduling_id: UUID,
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
    instance.scheduling_id = scheduling_id;

    return instance;
  }

  public static reconstruct<T extends Event>(
    this: new () => T,
    id?: UUID,
    name?: string,
    description?: string | null,
    scheduling_id?: UUID,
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
    instance._scheduling_id = scheduling_id;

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

  get scheduling_id(): UUID | undefined {
    return this._scheduling_id;
  }

  private set scheduling_id(new_scheduling_id: UUID) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "scheduling_id",
      new_scheduling_id,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate(
      "scheduling_id",
      new_scheduling_id,
    );
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._scheduling_id = new_scheduling_id;
  }
}

export default Event;
