import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";
import { id1Schema, type Id1 } from "./unions/id1.js";

export type ApiV1McpRequest = {
  /** JSON-RPC protocol version; this server accepts 2.0. @default "2.0" */
  jsonrpc?: "2.0";
  /**
   * Request identifier echoed exactly in one JSON-RPC response; supported notifications omit it and
   * receive an empty HTTP 202.
   */
  id?: Id1 | null;
  /** MCP method to invoke. */
  method: Method;
  /** Method-specific MCP parameters. */
  params?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1McpRequestSchema: Schema<ApiV1McpRequest> = s.object<ApiV1McpRequest>(
  {
    jsonrpc: s.defaulted(s.literal("2.0"), "2.0"),
    id: s.optionalNullable(s.lazy(() => id1Schema)),
    method: methodSchema,
    params: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
