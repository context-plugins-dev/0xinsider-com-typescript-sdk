import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grade1Schema, type Grade1 } from "./grade1.js";
import { observationSchema, type Observation } from "./observation.js";
import { status9Schema, type Status9 } from "./status9.js";

export type TraderGradeAt = {
  /** Prefixed trader id (trd_<wallet>). */
  id: string;
  /** Resolved wallet address, lowercased. */
  address: string;
  /** Requested event or decision time. */
  asOf: Date;
  /**
   * graded has a proven grade; ungraded is a proven null grade; unknown has no valid historical
   * observation.
   */
  status: Status9;
  /** Grade only when status is graded; null otherwise. */
  grade: Grade1 | null;
  /**
   * First proven visibility instant for this trader. Null when no observation exists. Earlier times
   * remain unknown.
   */
  availableFrom: Date | null;
  /** Proof row when status is graded or ungraded. Null when history is unknown. */
  observation: Observation | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderGradeAtSchema: Schema<TraderGradeAt> = s.object<TraderGradeAt>(
  {
    id: s.string(),
    address: s.string(),
    asOf: s.dateTime(),
    status: status9Schema,
    grade: s.nullable(s.lazy(() => grade1Schema)),
    availableFrom: s.nullable(s.dateTime()),
    observation: s.nullable(s.lazy(() => observationSchema)),
    _keysMap: {
      asOf: "as_of",
      availableFrom: "available_from",
    },
  },
  { additionalProperties: s.json() },
);
