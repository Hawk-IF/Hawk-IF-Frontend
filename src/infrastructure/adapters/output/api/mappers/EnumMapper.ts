export class EnumMapper {
  static map<TReturnType extends string>(
    value: unknown,
    map: Record<string, TReturnType>,
  ): TReturnType | null {
    if (value === null || value === undefined) {
      return null;
    }

    const normalizedKey = String(value).trim().toLowerCase();
    return map[normalizedKey] ?? null;
  }

  static mapList<TReturnType extends string>(
    values: unknown[],
    mapFn: (item: unknown) => TReturnType | null,
    returnFallback?: TReturnType[],
  ): TReturnType[] {
    if (!Array.isArray(values)) {
      return returnFallback && returnFallback.length > 0 ? returnFallback : [];
    }

    const mapped = values
      .map((item) => mapFn(item))
      .filter(
        (mappedValue): mappedValue is TReturnType => mappedValue !== null,
      );

    if (mapped.length > 0) {
      return mapped;
    }

    return returnFallback && returnFallback.length > 0 ? returnFallback : [];
  }

  static buildIncomingMap<TEnum extends string>(
    toApiMap: Record<TEnum, string>,
    aliases: Record<string, TEnum> = {},
  ): Record<string, TEnum> {
    const incomingMap: Record<string, TEnum> = {};

    (Object.keys(toApiMap) as TEnum[]).forEach((enumKey) => {
      const apiValue = toApiMap[enumKey].trim().toLowerCase();
      incomingMap[apiValue] = enumKey;
      incomingMap[enumKey.trim().toLowerCase()] = enumKey;
    });

    Object.entries(aliases).forEach(([alias, enumKey]) => {
      incomingMap[alias.trim().toLowerCase()] = enumKey;
    });

    return incomingMap;
  }

  static reverse<TEnum extends string>(
    value: TEnum | null | undefined,
    map: Record<TEnum, string>,
  ): string | null {
    if (value === null || value === undefined) {
      return null;
    }

    return map[value] ?? null;
  }

  static reverseList<TEnum extends string>(
    values: (TEnum | null | undefined)[],
    mapFn: (item: TEnum | null | undefined) => string | null,
  ): string[] {
    if (!Array.isArray(values)) {
      return [];
    }

    return values
      .map((item) => mapFn(item))
      .filter((mappedValue): mappedValue is string => mappedValue !== null);
  }
}
