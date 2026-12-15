export type GraphicsEdition = "classic" | "remaster";

export const EDITION_STORAGE_KEY = "echo-graphics-style-v1";

export function isGraphicsEdition(value: string | null): value is GraphicsEdition {
  return value === "classic" || value === "remaster";
}
