export class EnumMapper {
  static map(
    value: unknown,
    map: Record<string, string>,
    rowValue: unknown,
  ): string | null {
    if (value === null || value === undefined) {
      return null;
    }

    const normalizedKey = String(rowValue).trim().toLowerCase();

    return map[normalizedKey] ?? null;
  }

  static mapList<T = unknown>(
    values: T[],
    mapFn: (item: T) => string | null,
  ): string[] | null {
    const mapped = values
      .map((group) => mapFn(group))
      .filter((label): label is string => label !== null);

    return mapped.length > 0 ? mapped : null;
  }
}
