import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { data1InternalSchema, data1Schema, type Data1 } from "./data1.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type WhaleDatasetJob = {
  /** @default "whale_dataset_job" */
  object?: "whale_dataset_job";
  data: Data1;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whaleDatasetJobProperties: s.Shape<WhaleDatasetJob> = {
  object: s.defaulted(s.literal("whale_dataset_job"), "whale_dataset_job"),
  data: data1InternalSchema,
  meta: responseMetaInternalSchema,
};

export const whaleDatasetJobInternalSchema: Schema<WhaleDatasetJob> = s.object<WhaleDatasetJob>(
  whaleDatasetJobProperties,
  { additionalProperties: s.json() },
);

export const whaleDatasetJobSchema: Schema<WhaleDatasetJob> = s.lazySchema(() =>
  s.object<WhaleDatasetJob>(
    {
      ...whaleDatasetJobProperties,
      data: data1Schema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
