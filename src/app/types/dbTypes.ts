export type D1Param =
  | string
  | number
  | boolean
  | ArrayBuffer
  | Date
  | null
  | undefined;

export interface Env {
  cf_next: D1Database;
}
