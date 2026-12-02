import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  pickOfTheDayLedgerEntryInternalSchema,
  pickOfTheDayLedgerEntrySchema,
  type PickOfTheDayLedgerEntry,
} from "./unions/pick-of-the-day-ledger-entry.js";

export type ApiV1PickOfTheDayLedgerResponse1 = {
  /** @default "pick_of_the_day_ledger_entry" */
  object?: "pick_of_the_day_ledger_entry";
  /** One ledger entry. Read `state` to know which shape you have; the three are disjoint. */
  data: PickOfTheDayLedgerEntry;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1PickOfTheDayLedgerResponse1Properties: s.Shape<ApiV1PickOfTheDayLedgerResponse1> = {
  object: s.defaulted(s.literal("pick_of_the_day_ledger_entry"), "pick_of_the_day_ledger_entry"),
  data: pickOfTheDayLedgerEntryInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1PickOfTheDayLedgerResponse1InternalSchema: Schema<ApiV1PickOfTheDayLedgerResponse1> =
  s.object<ApiV1PickOfTheDayLedgerResponse1>(apiV1PickOfTheDayLedgerResponse1Properties, {
    additionalProperties: s.json(),
  });

export const apiV1PickOfTheDayLedgerResponse1Schema: Schema<ApiV1PickOfTheDayLedgerResponse1> = s.lazySchema(
  () =>
    s.object<ApiV1PickOfTheDayLedgerResponse1>(
      {
        ...apiV1PickOfTheDayLedgerResponse1Properties,
        data: pickOfTheDayLedgerEntrySchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
);
