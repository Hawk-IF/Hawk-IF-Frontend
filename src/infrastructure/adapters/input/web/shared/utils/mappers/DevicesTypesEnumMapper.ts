import { DevicesTypes } from "@domain/entities/enums/DevicesTypes";
import { EnumMapper } from "./EnumMapper";

const DEVICES_TYPES_MAP: Record<string, string> = {
  [DevicesTypes.SENSORS]: "Sensores",
};

export class DevicesTypesEnumMapper {
  static map(value: unknown, rowValue: unknown = value): string | null {
    return EnumMapper.map(value, DEVICES_TYPES_MAP, rowValue);
  }

  static mapList(values: unknown[]): string[] | null {
    return EnumMapper.mapList(values, (item) => this.map(item));
  }
}
