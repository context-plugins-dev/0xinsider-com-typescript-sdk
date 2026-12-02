import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  pickOfTheDayNoEntitledPicksInternalSchema,
  pickOfTheDayNoEntitledPicksSchema,
  type PickOfTheDayNoEntitledPicks,
} from "../pick-of-the-day-no-entitled-picks.js";
import { pickOfTheDayInternalSchema, pickOfTheDaySchema, type PickOfTheDay } from "../pick-of-the-day.js";

export type Data0XinsiderComPickOfTheDayApi = PickOfTheDay | PickOfTheDayNoEntitledPicks;

export const data0XinsiderComPickOfTheDayApiInternalSchema: Schema<Data0XinsiderComPickOfTheDayApi> =
  s.of<Data0XinsiderComPickOfTheDayApi>(
    s.union([
      s.lazy(() => pickOfTheDayInternalSchema),
      s.lazy(() => pickOfTheDayNoEntitledPicksInternalSchema),
    ]),
  );

export const data0XinsiderComPickOfTheDayApiSchema: Schema<Data0XinsiderComPickOfTheDayApi> = s.lazySchema(
  () =>
    s.of<Data0XinsiderComPickOfTheDayApi>(
      s.union([s.lazy(() => pickOfTheDaySchema), s.lazy(() => pickOfTheDayNoEntitledPicksSchema)]),
    ),
);
