// Entities
import BaseEntity from "../BaseEntity";

// Exceptions
import ValidatorException from "../../exceptions/ValidatorException";

// Validators
import notNullValidator from "../../validators/NotNullValidator";
import notUndefinedValidator from "../../validators/NotUndefinedValidator";

// Value Objects
import UUID from "../../valueObjects/UUID";

class Floor extends BaseEntity {
  private _number?: number;
  private _section_id?: UUID;

  public static create<T extends Floor>(
    this: new () => T,
    number: number,
    section_id: UUID,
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
    instance.number = number;
    instance.section_id = section_id;

    return instance;
  }

  public static reconstruct<T extends Floor>(
    this: new () => T,
    id?: UUID,
    number?: number,
    section_id?: UUID,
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
    instance._number = number;
    instance._section_id = section_id;

    return instance;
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

  get section_id(): UUID | undefined {
    return this._section_id;
  }

  private set section_id(new_section_id: UUID) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "section_id",
      new_section_id,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate(
      "section_id",
      new_section_id,
    );
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._section_id = new_section_id;
  }
}

export default Floor;
