import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The departed card's admitted_by: most_held_48h on an admission=most_held_48h response. */
export const AdmittedBy1 = {
  MostHeld: "most_held",
  SoonestKickoff: "soonest_kickoff",
  MostHeld48H: "most_held_48h",
} as const;
export type AdmittedBy1 = (typeof AdmittedBy1)[keyof typeof AdmittedBy1] | (string & {});

export const admittedBy1Schema: EnumSchema<AdmittedBy1> = s.enumOf<AdmittedBy1>(AdmittedBy1);
