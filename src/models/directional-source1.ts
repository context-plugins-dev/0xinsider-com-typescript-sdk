import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** degraded means directional enrichment was unavailable. */
export const DirectionalSource1 = {
  Live: "live",
  Degraded: "degraded",
} as const;
export type DirectionalSource1 = (typeof DirectionalSource1)[keyof typeof DirectionalSource1] | (string & {});

export const directionalSource1Schema: EnumSchema<DirectionalSource1> =
  s.enumOf<DirectionalSource1>(DirectionalSource1);
