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
}
