/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as functions_stripe from "../functions/stripe.js";
import type * as functions_tarea from "../functions/tarea.js";
import type * as functions_users from "../functions/users.js";
import type * as http from "../http.js";
import type * as lib_stripe from "../lib/stripe.js";
import type * as templates_auth from "../templates/auth.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "functions/stripe": typeof functions_stripe;
  "functions/tarea": typeof functions_tarea;
  "functions/users": typeof functions_users;
  http: typeof http;
  "lib/stripe": typeof lib_stripe;
  "templates/auth": typeof templates_auth;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
