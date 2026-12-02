import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformCapabilitiesSchema, type PlatformCapabilities } from "./platform-capabilities.js";

export type Platforms1 = {
  polymarket: PlatformCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platforms1Schema: Schema<Platforms1> = s.object<Platforms1>(
  {
    polymarket: platformCapabilitiesSchema,
  },
  { additionalProperties: s.json() },
);
