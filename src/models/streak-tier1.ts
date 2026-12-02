import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Hot-streak tier (trailing-7d cross-sectional percentile); a separate axis from the all-time
 * grade. Omitted when there is no recent activity.
 */
export const StreakTier1 = {
  Hot: "hot",
  Rising: "rising",
  Neutral: "neutral",
  Cooling: "cooling",
  Cold: "cold",
} as const;
export type StreakTier1 = (typeof StreakTier1)[keyof typeof StreakTier1] | (string & {});

export const streakTier1Schema: EnumSchema<StreakTier1> = s.enumOf<StreakTier1>(StreakTier1);
