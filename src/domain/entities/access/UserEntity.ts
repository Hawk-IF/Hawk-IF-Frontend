// Entities
import BaseEntity from "../BaseEntity";

// Exceptions
import ValidatorException from "../../exceptions/ValidatorException";

// Validators
import notNullValidator from "../../validators/NotNullValidator";
import notUndefinedValidator from "../../validators/NotUndefinedValidator";

// Value Objects
import Email from "../../valueObjects/Email";
import UUID from "../../valueObjects/UUID";
import Registration from "../../valueObjects/Registration";

class User extends BaseEntity {
  private _name?: string;
  private _photo_url?: string | null;
  private _registration?: Registration | null;
  private _email?: Email;
  private _campus_id?: UUID;

  public static create<T extends User>(
    this: new () => T,
    name: string,
    photo_url: string | null,
    registration: Registration | null,
    email: Email,
    campus_id: UUID,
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
    instance.photo_url = photo_url;
    instance.registration = registration;
    instance.email = email;
    instance.campus_id = campus_id;

    return instance;
  }

  public static reconstruct<T extends User>(
    this: new () => T,
    id?: UUID,
    name?: string,
    photo_url?: string | null,
    registration?: Registration | null,
    email?: Email,
    campus_id?: UUID,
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
    instance._photo_url = photo_url;
    instance._registration = registration;
    instance._email = email;
    instance._campus_id = campus_id;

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

  get photo_url(): string | null | undefined {
    return this._photo_url;
  }

  private set photo_url(new_photo_url: string | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "photo_url",
      new_photo_url,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._photo_url = new_photo_url;
  }

  get registration(): Registration | null | undefined {
    return this._registration;
  }

  private set registration(new_registration: Registration | null) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "registration",
      new_registration,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    this._registration = new_registration;
  }

  get email(): Email | undefined {
    return this._email;
  }

  private set email(new_email: Email) {
    const notUndefinedValidate = notUndefinedValidator.validate(
      "email",
      new_email,
    );
    if (notUndefinedValidate)
      throw new ValidatorException([notUndefinedValidate]);

    const notNullValidate = notNullValidator.validate("email", new_email);
    if (notNullValidate) throw new ValidatorException([notNullValidate]);

    this._email = new_email;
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
}

export default User;
