export function formatWithZeros(value: number | string, length: number = 4) {
  return String(value).padStart(length, "0");
}
