import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platforms1Schema, type Platforms1 } from "./platforms1.js";

export type Platforms = {
  platforms: Platforms1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platformsSchema: Schema<Platforms> = s.object<Platforms>(
  {
    platforms: platforms1Schema,
  },
  { additionalProperties: s.json() },
);
