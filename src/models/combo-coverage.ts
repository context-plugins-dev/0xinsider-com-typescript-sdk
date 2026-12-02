import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comboCoverageCursorSchema, type ComboCoverageCursor } from "./combo-coverage-cursor.js";
import { state1Schema, type State1 } from "./state1.js";

export type ComboCoverage = {
  state: State1;
  ingestEnabled: boolean;
  cursors: ComboCoverageCursor[];
  maxLagBlocks: number | null;
  oldestCursorUpdate: Date | null;
  lifecycleLagBlocks: number | null;
  lifecycleBackfilling: boolean;
  /** Time the coverage state was evaluated; not a market-price timestamp. */
  computedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboCoverageSchema: Schema<ComboCoverage> = s.object<ComboCoverage>(
  {
    state: state1Schema,
    ingestEnabled: s.boolean(),
    cursors: s.array(s.lazy(() => comboCoverageCursorSchema)),
    maxLagBlocks: s.nullable(s.int()),
    oldestCursorUpdate: s.nullable(s.dateTime()),
    lifecycleLagBlocks: s.nullable(s.int()),
    lifecycleBackfilling: s.boolean(),
    computedAt: s.dateTime(),
    _keysMap: {
      ingestEnabled: "ingest_enabled",
      maxLagBlocks: "max_lag_blocks",
      oldestCursorUpdate: "oldest_cursor_update",
      lifecycleLagBlocks: "lifecycle_lag_blocks",
      lifecycleBackfilling: "lifecycle_backfilling",
      computedAt: "computed_at",
    },
  },
  { additionalProperties: s.json() },
);
