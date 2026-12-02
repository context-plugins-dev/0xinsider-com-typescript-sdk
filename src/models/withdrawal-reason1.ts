import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why the site withdrew this pick from its track record, or null when the pick counts.
 * provider_game_cancelled: Polymarket marked the game Cancelled while the pick was pending.
 * published_after_kickoff: the pick was published at or after its game started, including a
 * suspended match that resumed later, so it was never a pre-game pick; this can be set after the
 * pick settled. A withdrawn pick keeps its commitment and its real outcome here, but the site's
 * record leaves it out of every count and money figure. Not part of the hashed payload, so it never
 * moves commitment_hash.
 */
export const WithdrawalReason1 = {
  ProviderGameCancelled: "provider_game_cancelled",
  PublishedAfterKickoff: "published_after_kickoff",
} as const;
export type WithdrawalReason1 = (typeof WithdrawalReason1)[keyof typeof WithdrawalReason1] | (string & {});

export const withdrawalReason1Schema: EnumSchema<WithdrawalReason1> =
  s.enumOf<WithdrawalReason1>(WithdrawalReason1);
