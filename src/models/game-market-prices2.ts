import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { observationSourceSchema, type ObservationSource } from "./observation-source.js";
import {
  gameMarketProviderPricesInternalSchema,
  gameMarketProviderPricesSchema,
  type GameMarketProviderPrices,
} from "./unions/game-market-provider-prices.js";

/**
 * Default provider moneyline state. Omitted when this market has no classified moneyline
 * projection; incomplete and invalid projections remain explicit.
 */
export type GameMarketPrices2 = {
  provider: GameMarketProviderPrices;
  /**
   * Board cache vintage for Gamma or the older CLOB leg clock. Null when no reliable clock is
   * available; never a Gamma-authored timestamp.
   */
  observedAt: Date | null;
  /**
   * The clock used for observed_at. board_snapshot is this service’s cache observation, not a
   * provider source timestamp.
   */
  observationSource: ObservationSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const gameMarketPrices2Properties: s.Shape<GameMarketPrices2> = {
  provider: gameMarketProviderPricesInternalSchema,
  observedAt: s.nullable(s.dateTime()),
  observationSource: observationSourceSchema,
  _keysMap: {
    observedAt: "observed_at",
    observationSource: "observation_source",
  },
};

export const gameMarketPrices2InternalSchema: Schema<GameMarketPrices2> = s.object<GameMarketPrices2>(
  gameMarketPrices2Properties,
  { additionalProperties: s.json() },
);

export const gameMarketPrices2Schema: Schema<GameMarketPrices2> = s.lazySchema(() =>
  s.object<GameMarketPrices2>(
    {
      ...gameMarketPrices2Properties,
      provider: gameMarketProviderPricesSchema,
    },
    { additionalProperties: s.json() },
  ),
);
