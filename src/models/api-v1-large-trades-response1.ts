import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeDetailInternalSchema,
  largeTradeDetailSchema,
  type LargeTradeDetail,
} from "./large-trade-detail.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LargeTradesResponse1 = {
  /** @default "large_trade" */
  object?: "large_trade";
  data: LargeTradeDetail;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargeTradesResponse1Properties: s.Shape<ApiV1LargeTradesResponse1> = {
  object: s.defaulted(s.literal("large_trade"), "large_trade"),
  data: largeTradeDetailInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1LargeTradesResponse1InternalSchema: Schema<ApiV1LargeTradesResponse1> =
  s.object<ApiV1LargeTradesResponse1>(apiV1LargeTradesResponse1Properties, {
    additionalProperties: s.json(),
  });

export const apiV1LargeTradesResponse1Schema: Schema<ApiV1LargeTradesResponse1> = s.lazySchema(() =>
  s.object<ApiV1LargeTradesResponse1>(
    {
      ...apiV1LargeTradesResponse1Properties,
      data: largeTradeDetailSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
