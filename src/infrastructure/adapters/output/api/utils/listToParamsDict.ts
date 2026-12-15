export default function listToParamsDict(
  values: readonly string[] | undefined,
  field: string,
): Record<string, string[]> {
  const key = field.trim();

  if (!values?.length || !key) {
    return {};
  }

  const cleanValues = values.map((item) => item.trim()).filter(Boolean);

  if (cleanValues.length === 0) {
    return {};
  }

  return {
    [key]: cleanValues,
  };
}
