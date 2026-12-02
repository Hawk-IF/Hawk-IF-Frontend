// Value Objects
import UUID from "../valueObjects/UUID";

// Exceptions
import ValidatorException from "../exceptions/ValidatorException";

// Validators
import currentDateValidator from "../validators/CurrentDateValidator";
import notUndefinedValidator from "../validators/NotUndefinedValidator";
import notNullValidator from "../validators/NotNullValidator";

abstract class BaseEntity {
  protected _id?: UUID;
  protected _created_at?: Date;
  protected _updated_at?: Date;
  protected _created_by?: UUID | null;
  protected _updated_by?: UUID | null;

  get id(): UUID | undefined {
    return this._id;
  }

  get created_at(): Date | undefined {
    return this._created_at;
  }

  protected set created_at(new_created_at: Date) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "created_at",
      new_created_at,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate(
      "created_at",
      new_created_at,
    );
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    const currentDateValidate = currentDateValidator.validate(
      "created_at",
      new_created_at,
    );
    if (currentDateValidate)
      throw new ValidatorException([currentDateValidate]);

    this._created_at = new_created_at;
  }

  get updated_at(): Date | undefined {
    return this._updated_at;
  }

  protected set updated_at(new_updated_at: Date) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "updated_at",
      new_updated_at,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate(
      "updated_at",
      new_updated_at,
    );
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    const currentDateValidate = currentDateValidator.validate(
      "updated_at",
      new_updated_at,
    );
    if (currentDateValidate)
      throw new ValidatorException([currentDateValidate]);

    this._updated_at = new_updated_at;
  }

  get created_by(): UUID | null | undefined {
    return this._created_by;
  }

  protected set created_by(new_created_by: UUID | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "created_by",
      new_created_by,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._created_by = new_created_by;
  }

  get updated_by(): UUID | null | undefined {
    return this._updated_by;
  }

  protected set updated_by(new_updated_by: UUID | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "updated_by",
      new_updated_by,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._updated_by = new_updated_by;
  }
}

export default BaseEntity;
