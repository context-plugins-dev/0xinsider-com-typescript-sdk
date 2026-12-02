import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freshness1Schema, type Freshness1 } from "./freshness1.js";
import { liquiditySchema, type Liquidity } from "./liquidity.js";
import {
  marketSnapshotTrust1InternalSchema,
  marketSnapshotTrust1Schema,
  type MarketSnapshotTrust1,
} from "./market-snapshot-trust1.js";
import { market1Schema, type Market1 } from "./market1.js";
import { outcome1InternalSchema, outcome1Schema, type Outcome1 } from "./outcome1.js";
import { sportsInternalSchema, sportsSchema, type Sports } from "./sports.js";

export type MarketSnapshot = {
  market: Market1;
  outcomes: Outcome1[];
  liquidity: Liquidity;
  sports: Sports;
  freshness: Freshness1;
  /**
   * Price and spread trust metadata. Present only when expand=trust or expand[]=trust is requested.
   */
  trust?: MarketSnapshotTrust1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const marketSnapshotProperties: s.Shape<MarketSnapshot> = {
  market: market1Schema,
  outcomes: s.array(s.lazy(() => outcome1InternalSchema)),
  liquidity: liquiditySchema,
  sports: sportsInternalSchema,
  freshness: freshness1Schema,
  trust: s.optional(s.lazy(() => marketSnapshotTrust1InternalSchema)),
};

export const marketSnapshotInternalSchema: Schema<MarketSnapshot> = s.object<MarketSnapshot>(
  marketSnapshotProperties,
  { additionalProperties: s.json() },
);

export const marketSnapshotSchema: Schema<MarketSnapshot> = s.lazySchema(() =>
  s.object<MarketSnapshot>(
    {
      ...marketSnapshotProperties,
      outcomes: s.array(s.lazy(() => outcome1Schema)),
      sports: sportsSchema,
      trust: s.optional(s.lazy(() => marketSnapshotTrust1Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
