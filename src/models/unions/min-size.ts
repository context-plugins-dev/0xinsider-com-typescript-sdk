import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MinSize = number | string;

export const minSizeInternalSchema: Schema<MinSize> = s.of<MinSize>(s.union([s.float64(), s.string()]));

export const minSizeSchema: Schema<MinSize> = s.lazySchema(() =>
  s.of<MinSize>(s.union([s.float64().check(s.gte(0), s.lte(1000000000000000)), s.string()])),
);
