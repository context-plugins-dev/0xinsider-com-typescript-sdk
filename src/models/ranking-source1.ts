import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** live uses the current graded holder pile; db_only is a weaker stored-data fallback. */
export const RankingSource1 = {
  Live: "live",
  DbOnly: "db_only",
} as const;
export type RankingSource1 = (typeof RankingSource1)[keyof typeof RankingSource1] | (string & {});

export const rankingSource1Schema: EnumSchema<RankingSource1> = s.enumOf<RankingSource1>(RankingSource1);
