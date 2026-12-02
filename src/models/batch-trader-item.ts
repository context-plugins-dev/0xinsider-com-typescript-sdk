import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiErrorBody0XinsiderComTradersApiInternalSchema,
  apiErrorBody0XinsiderComTradersApiSchema,
  type ApiErrorBody0XinsiderComTradersApi,
} from "./api-error-body0-xinsider-com-traders-api.js";
import {
  status110XinsiderComTradersApiSchema,
  type Status110XinsiderComTradersApi,
} from "./status110-xinsider-com-traders-api.js";
import {
  trader0XinsiderComTradersApiInternalSchema,
  trader0XinsiderComTradersApiSchema,
  type Trader0XinsiderComTradersApi,
} from "./trader0-xinsider-com-traders-api.js";

export type BatchTraderItem = {
  /** Zero-based request index. Duplicate inputs keep separate result rows. */
  index: number;
  input: string;
  status: Status110XinsiderComTradersApi;
  data?: Trader0XinsiderComTradersApi;
  error?: ApiErrorBody0XinsiderComTradersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchTraderItemProperties: s.Shape<BatchTraderItem> = {
  index: s.int(),
  input: s.string(),
  status: status110XinsiderComTradersApiSchema,
  data: s.optional(s.lazy(() => trader0XinsiderComTradersApiInternalSchema)),
  error: s.optional(s.lazy(() => apiErrorBody0XinsiderComTradersApiInternalSchema)),
};

export const batchTraderItemInternalSchema: Schema<BatchTraderItem> = s.object<BatchTraderItem>(
  batchTraderItemProperties,
  { additionalProperties: s.json() },
);

export const batchTraderItemSchema: Schema<BatchTraderItem> = s.lazySchema(() =>
  s.object<BatchTraderItem>(
    {
      ...batchTraderItemProperties,
      data: s.optional(s.lazy(() => trader0XinsiderComTradersApiSchema)),
      error: s.optional(s.lazy(() => apiErrorBody0XinsiderComTradersApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
