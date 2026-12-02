import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Hot-streak tier (trailing-7d cross-sectional percentile); a separate axis from the all-time
 * grade. Omitted when there is no recent activity.
 */
export const StreakTier0XinsiderComTradersApi = {
  Hot: "hot",
  Rising: "rising",
  Neutral: "neutral",
  Cooling: "cooling",
  Cold: "cold",
} as const;
export type StreakTier0XinsiderComTradersApi =
  | (typeof StreakTier0XinsiderComTradersApi)[keyof typeof StreakTier0XinsiderComTradersApi]
  | (string & {});

export const streakTier0XinsiderComTradersApiSchema: EnumSchema<StreakTier0XinsiderComTradersApi> =
  s.enumOf<StreakTier0XinsiderComTradersApi>(StreakTier0XinsiderComTradersApi);
