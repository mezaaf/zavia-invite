/**
 * Ensures a nullable value is present at runtime without using `as unknown as`
 * or non-null assertion (`!`).
 */
export function assertDefined<T>(
  value: T | null | undefined,
  message: string,
): T {
  if (value === null || value === undefined) {
    throw new Error(message);
  }
  return value;
}
