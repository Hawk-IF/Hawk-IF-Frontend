import { DevicesTypes } from "@domain/entities/enums/DevicesTypes";
import { EnumMapper } from "./EnumMapper";

const API_TO_DEVICE_TYPE_MAP: Record<string, DevicesTypes> = {
  // SENSORS
  sensors: DevicesTypes.SENSORS,
  sensor: DevicesTypes.SENSORS,
  sensores: DevicesTypes.SENSORS,
};

export class DevicesTypesEnumMapper {
  static map(value: unknown): DevicesTypes | null {
    return EnumMapper.map(value, API_TO_DEVICE_TYPE_MAP);
  }

  static mapList(values: unknown[]): DevicesTypes[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      DevicesTypes.SENSORS,
    ]);
  }
}
