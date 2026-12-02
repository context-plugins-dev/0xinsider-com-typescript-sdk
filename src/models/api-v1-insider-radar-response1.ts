import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  suspiciousTradeInternalSchema,
  suspiciousTradeSchema,
  type SuspiciousTrade,
} from "./suspicious-trade.js";

export type ApiV1InsiderRadarResponse1 = {
  /** @default "radar_flag" */
  object?: "radar_flag";
  data: SuspiciousTrade;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1InsiderRadarResponse1Properties: s.Shape<ApiV1InsiderRadarResponse1> = {
  object: s.defaulted(s.literal("radar_flag"), "radar_flag"),
  data: suspiciousTradeInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1InsiderRadarResponse1InternalSchema: Schema<ApiV1InsiderRadarResponse1> =
  s.object<ApiV1InsiderRadarResponse1>(apiV1InsiderRadarResponse1Properties, {
    additionalProperties: s.json(),
  });

export const apiV1InsiderRadarResponse1Schema: Schema<ApiV1InsiderRadarResponse1> = s.lazySchema(() =>
  s.object<ApiV1InsiderRadarResponse1>(
    {
      ...apiV1InsiderRadarResponse1Properties,
      data: suspiciousTradeSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
