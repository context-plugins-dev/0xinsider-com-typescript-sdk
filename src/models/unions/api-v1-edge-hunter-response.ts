import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  edgeHunterBoardResponseInternalSchema,
  edgeHunterBoardResponseSchema,
  type EdgeHunterBoardResponse,
} from "../edge-hunter-board-response.js";
import {
  edgeHunterObservationsResponseInternalSchema,
  edgeHunterObservationsResponseSchema,
  type EdgeHunterObservationsResponse,
} from "../edge-hunter-observations-response.js";
import {
  edgeHunterSignalsResponseInternalSchema,
  edgeHunterSignalsResponseSchema,
  type EdgeHunterSignalsResponse,
} from "../edge-hunter-signals-response.js";

export type ApiV1EdgeHunterResponse =
  | EdgeHunterBoardResponse
  | EdgeHunterSignalsResponse
  | EdgeHunterObservationsResponse;

export const apiV1EdgeHunterResponseInternalSchema: Schema<ApiV1EdgeHunterResponse> =
  s.of<ApiV1EdgeHunterResponse>(
    s.union([
      s.lazy(() => edgeHunterBoardResponseInternalSchema),
      s.lazy(() => edgeHunterSignalsResponseInternalSchema),
      s.lazy(() => edgeHunterObservationsResponseInternalSchema),
    ]),
  );

export const apiV1EdgeHunterResponseSchema: Schema<ApiV1EdgeHunterResponse> = s.lazySchema(() =>
  s.of<ApiV1EdgeHunterResponse>(
    s.union([
      s.lazy(() => edgeHunterBoardResponseSchema),
      s.lazy(() => edgeHunterSignalsResponseSchema),
      s.lazy(() => edgeHunterObservationsResponseSchema),
    ]),
  ),
);
