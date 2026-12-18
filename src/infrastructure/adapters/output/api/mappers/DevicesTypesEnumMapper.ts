import { DevicesTypes } from "@domain/entities/enums/DevicesTypes";
import { EnumMapper } from "./EnumMapper";

const DEVICE_TYPE_TO_API_MAP: Record<DevicesTypes, string> = {
  [DevicesTypes.SENSORS]: "Sensors",
};

const API_TO_DEVICE_TYPE_MAP = EnumMapper.buildIncomingMap(
  DEVICE_TYPE_TO_API_MAP,
);

export class DevicesTypesEnumMapper {
  static map(value: unknown): DevicesTypes | null {
    return EnumMapper.map(value, API_TO_DEVICE_TYPE_MAP);
  }

  static mapList(values: unknown[]): DevicesTypes[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      DevicesTypes.SENSORS,
    ]);
  }

  static reverse(value: DevicesTypes | null | undefined): string | null {
    return EnumMapper.reverse(value, DEVICE_TYPE_TO_API_MAP);
  }

  static reverseList(values: (DevicesTypes | null | undefined)[]): string[] {
    return EnumMapper.reverseList(values, (value) => this.reverse(value));
  }
}
