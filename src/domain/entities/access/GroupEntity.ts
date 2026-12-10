// Entities
import BaseEntity from "../BaseEntity";

// Enums
import type { GroupsTypes } from "../enums/GroupsTypes";

// Exceptions
import ValidatorException from "../../exceptions/ValidatorException";

// Validators
import notNullValidator from "../../validators/NotNullValidator";
import notUndefinedValidator from "../../validators/NotUndefinedValidator";

// Value Objects
import UUID from "../../valueObjects/UUID";

class Group extends BaseEntity {
  private _name?: GroupsTypes;

  public static create<T extends Group>(
    this: new () => T,
    name: GroupsTypes,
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

    return instance;
  }

  public static reconstruct<T extends Group>(
    this: new () => T,
    id?: UUID,
    name?: GroupsTypes,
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

    return instance;
  }

  get name(): GroupsTypes | undefined {
    return this._name;
  }

  private set name(new_name: GroupsTypes) {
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
}

export default Group;
