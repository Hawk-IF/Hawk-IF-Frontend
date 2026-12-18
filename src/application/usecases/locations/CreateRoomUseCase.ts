import { type ICreateRoomUseCase } from "@/src/application/ports/input/locations/IRoomUseCases";

// Repositories
import { type IRoomRepository } from "@/src/application/ports/output/locations/IRoomRepositories";

// Entities
import Room from "@domain/entities/locations/RoomEntity";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";

// Validators
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";
import enumValidator from "@/src/domain/validators/EnumValidator";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

// Enums
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@/src/domain/entities/enums/RoomsTypes";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

class CreateRoomUseCase implements ICreateRoomUseCase {
  constructor(private readonly RoomRepository: IRoomRepository) {}

  async execute(payload: {
    name: string;
    description: string | null;
    floor_id: string;
    number: number;
    status: string;
    type: string;
    capacity: number | null;
  }): Promise<{ room: Room; floor: Floor; section: Section }> {
    const floorId = new UUID(payload.floor_id);

    const validName = payload.name.trim();
    const validDescription = payload.description
      ? payload.description.trim()
      : null;
    const validType = payload.type.trim();
    const validStatus = payload.status.trim();

    const errors = [];

    const validateName = requiredStringValidator.validate("name", validName);
    if (validateName) errors.push(validateName);

    const validateRequiredType = requiredStringValidator.validate(
      "type",
      validType,
    );
    if (validateRequiredType) {
      errors.push(validateRequiredType);
    } else {
      const validateEnumType = enumValidator.validate("type", {
        enumObj: RoomsTypes,
        value: validType,
      });
      if (validateEnumType) errors.push(validateEnumType);
    }

    const validateRequiredStatus = requiredStringValidator.validate(
      "status",
      validStatus,
    );
    if (validateRequiredStatus) {
      errors.push(validateRequiredStatus);
    } else {
      const validateEnumStatus = enumValidator.validate("status", {
        enumObj: RoomsStatus,
        value: validStatus,
      });
      if (validateEnumStatus) errors.push(validateEnumStatus);
    }

    if (errors.length > 0) {
      throw new ValidatorException(errors);
    }

    const room = Room.create(
      validName,
      validDescription,
      floorId,
      payload.number,
      validStatus as RoomsStatus,
      validType as RoomsTypes,
      payload.capacity,
      null,
      null,
    );

    return await this.RoomRepository.save(room);
  }
}

export default CreateRoomUseCase;
