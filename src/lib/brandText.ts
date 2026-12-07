const LEGACY_BRAND_PATTERN = /\bcamping[\s-]+casamance\b/gi;
const URL_FIELD_PATTERN = /(?:url|href|src|path|image|photo|logo)$/i;

export function sanitizeLegacyBrandContent<T>(
  value: T,
  fieldName?: string,
): T {
  if (typeof value === "string") {
    if (fieldName && URL_FIELD_PATTERN.test(fieldName)) return value;
    return value.replace(LEGACY_BRAND_PATTERN, "Hôtel Kadiandoumagne") as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeLegacyBrandContent(item, fieldName)) as T;
  }
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        sanitizeLegacyBrandContent(item, key),
      ]),
    ) as T;
  }
  return value;
}
