import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksResponse1 = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksResponse1Properties: s.Shape<ApiV1WebhooksResponse1> = {
  object: s.defaulted(s.literal("webhook"), "webhook"),
  data: webhookEndpointInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WebhooksResponse1InternalSchema: Schema<ApiV1WebhooksResponse1> =
  s.object<ApiV1WebhooksResponse1>(apiV1WebhooksResponse1Properties, { additionalProperties: s.json() });

export const apiV1WebhooksResponse1Schema: Schema<ApiV1WebhooksResponse1> = s.lazySchema(() =>
  s.object<ApiV1WebhooksResponse1>(
    {
      ...apiV1WebhooksResponse1Properties,
      data: webhookEndpointSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
