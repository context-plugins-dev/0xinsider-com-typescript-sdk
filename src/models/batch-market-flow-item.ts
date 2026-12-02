import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiErrorBodyInternalSchema, apiErrorBodySchema, type ApiErrorBody } from "./api-error-body.js";
import { marketFlowSchema, type MarketFlow } from "./market-flow.js";
import { status13Schema, type Status13 } from "./status13.js";

export type BatchMarketFlowItem = {
  /** Zero-based request index. Duplicate inputs keep separate result rows. */
  index: number;
  input: string;
  status: Status13;
  data?: MarketFlow;
  error?: ApiErrorBody;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchMarketFlowItemProperties: s.Shape<BatchMarketFlowItem> = {
  index: s.int(),
  input: s.string(),
  status: status13Schema,
  data: s.optional(s.lazy(() => marketFlowSchema)),
  error: s.optional(s.lazy(() => apiErrorBodyInternalSchema)),
};

export const batchMarketFlowItemInternalSchema: Schema<BatchMarketFlowItem> = s.object<BatchMarketFlowItem>(
  batchMarketFlowItemProperties,
  { additionalProperties: s.json() },
);

export const batchMarketFlowItemSchema: Schema<BatchMarketFlowItem> = s.lazySchema(() =>
  s.object<BatchMarketFlowItem>(
    {
      ...batchMarketFlowItemProperties,
      error: s.optional(s.lazy(() => apiErrorBodySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
