import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { comboWindowStatsSchema, type ComboWindowStats } from "../combo-window-stats.js";

export type Window1 = ComboWindowStats;

export const window1Schema: Schema<Window1> = s.of<Window1>(s.union([s.lazy(() => comboWindowStatsSchema)]));
