import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * idle when no staged rotation exists, pending after prepare, and overlap after activate while both
 * signing secrets are accepted.
 */
export const Status10XinsiderComWebhooksApi = {
  Idle: "idle",
  Pending: "pending",
  Overlap: "overlap",
} as const;
export type Status10XinsiderComWebhooksApi =
  | (typeof Status10XinsiderComWebhooksApi)[keyof typeof Status10XinsiderComWebhooksApi]
  | (string & {});

export const status10XinsiderComWebhooksApiSchema: EnumSchema<Status10XinsiderComWebhooksApi> =
  s.enumOf<Status10XinsiderComWebhooksApi>(Status10XinsiderComWebhooksApi);
