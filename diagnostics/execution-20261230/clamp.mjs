export function clamp(value, min, max) {
  if (min > max) throw new RangeError("Invalid bounds");
  return Math.min(max, Math.max(min, value));
}
