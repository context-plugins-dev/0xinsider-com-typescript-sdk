import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status10XinsiderComSystemApi = {
  Ok: "ok",
  Degraded: "degraded",
  Down: "down",
  NotChecked: "not_checked",
} as const;
export type Status10XinsiderComSystemApi =
  | (typeof Status10XinsiderComSystemApi)[keyof typeof Status10XinsiderComSystemApi]
  | (string & {});

export const status10XinsiderComSystemApiSchema: EnumSchema<Status10XinsiderComSystemApi> =
  s.enumOf<Status10XinsiderComSystemApi>(Status10XinsiderComSystemApi);
