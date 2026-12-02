import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Expand10XinsiderComMarketsApi = {
  Trust: "trust",
} as const;
export type Expand10XinsiderComMarketsApi =
  | (typeof Expand10XinsiderComMarketsApi)[keyof typeof Expand10XinsiderComMarketsApi]
  | (string & {});

export const expand10XinsiderComMarketsApiSchema: EnumSchema<Expand10XinsiderComMarketsApi> =
  s.enumOf<Expand10XinsiderComMarketsApi>(Expand10XinsiderComMarketsApi);
