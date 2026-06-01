export function isValidDate(value: Date): boolean {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

export function toIsoDate(value: Date): string {
  if (!isValidDate(value)) {
    throw new TypeError("value must be a valid Date");
  }

  return value.toISOString().slice(0, 10);
}
