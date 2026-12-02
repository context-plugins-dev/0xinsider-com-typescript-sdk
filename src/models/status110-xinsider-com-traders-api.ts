import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status110XinsiderComTradersApi = {
  Ok: "ok",
  Error: "error",
} as const;
export type Status110XinsiderComTradersApi =
  | (typeof Status110XinsiderComTradersApi)[keyof typeof Status110XinsiderComTradersApi]
  | (string & {});

export const status110XinsiderComTradersApiSchema: EnumSchema<Status110XinsiderComTradersApi> =
  s.enumOf<Status110XinsiderComTradersApi>(Status110XinsiderComTradersApi);
