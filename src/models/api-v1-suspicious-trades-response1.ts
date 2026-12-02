import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  suspiciousTradeInternalSchema,
  suspiciousTradeSchema,
  type SuspiciousTrade,
} from "./suspicious-trade.js";

export type ApiV1SuspiciousTradesResponse1 = {
  /** @default "suspicious_trade" */
  object?: "suspicious_trade";
  data: SuspiciousTrade;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1SuspiciousTradesResponse1Properties: s.Shape<ApiV1SuspiciousTradesResponse1> = {
  object: s.defaulted(s.literal("suspicious_trade"), "suspicious_trade"),
  data: suspiciousTradeInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1SuspiciousTradesResponse1InternalSchema: Schema<ApiV1SuspiciousTradesResponse1> =
  s.object<ApiV1SuspiciousTradesResponse1>(apiV1SuspiciousTradesResponse1Properties, {
    additionalProperties: s.json(),
  });

export const apiV1SuspiciousTradesResponse1Schema: Schema<ApiV1SuspiciousTradesResponse1> = s.lazySchema(() =>
  s.object<ApiV1SuspiciousTradesResponse1>(
    {
      ...apiV1SuspiciousTradesResponse1Properties,
      data: suspiciousTradeSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
