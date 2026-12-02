import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { status7Schema, type Status7 } from "./status7.js";

/** How provider-owned facts were reconciled with stored/read-model values. */
export type TrustReconciliation = {
  status: Status7;
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustReconciliationSchema: Schema<TrustReconciliation> = s.object<TrustReconciliation>(
  {
    status: status7Schema,
    detail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
