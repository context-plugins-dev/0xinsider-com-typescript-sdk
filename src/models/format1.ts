import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Serialization used for the decompressed content. */
export const Format1 = {
  Json: "json",
  Ndjson: "ndjson",
  Csv: "csv",
} as const;
export type Format1 = (typeof Format1)[keyof typeof Format1] | (string & {});

export const format1Schema: EnumSchema<Format1> = s.enumOf<Format1>(Format1);
