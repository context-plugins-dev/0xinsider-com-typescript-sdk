import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeDetailInternalSchema,
  largeTradeDetailSchema,
  type LargeTradeDetail,
} from "./large-trade-detail.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1WhaleTradesResponse1 = {
  /** @default "whale_trade" */
  object?: "whale_trade";
  data: LargeTradeDetail;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WhaleTradesResponse1Properties: s.Shape<ApiV1WhaleTradesResponse1> = {
  object: s.defaulted(s.literal("whale_trade"), "whale_trade"),
  data: largeTradeDetailInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WhaleTradesResponse1InternalSchema: Schema<ApiV1WhaleTradesResponse1> =
  s.object<ApiV1WhaleTradesResponse1>(apiV1WhaleTradesResponse1Properties, {
    additionalProperties: s.json(),
  });

export const apiV1WhaleTradesResponse1Schema: Schema<ApiV1WhaleTradesResponse1> = s.lazySchema(() =>
  s.object<ApiV1WhaleTradesResponse1>(
    {
      ...apiV1WhaleTradesResponse1Properties,
      data: largeTradeDetailSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
