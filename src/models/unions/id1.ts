import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Request identifier echoed exactly in one JSON-RPC response; supported notifications omit it and
 * receive an empty HTTP 202.
 */
export type Id1 = string | number;

export const id1Schema: Schema<Id1> = s.of<Id1>(s.union([s.string(), s.float64()]));
