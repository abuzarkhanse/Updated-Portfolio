/**
 * Accepts any usual way of writing an international number (+92 346..., 0092-346...)
 * and returns it as +923461234567, or null if it has no country code or a wrong length.
 */
export function toInternational(input: string) {
  const compact = input.replace(/[\s().-]/g, "").replace(/^00/, "+");
  return /^\+[1-9]\d{7,14}$/.test(compact) ? compact : null;
}
