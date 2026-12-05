/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as data_festivals from "../data/festivals.js";
import type * as favorites from "../favorites.js";
import type * as festivals from "../festivals.js";
import type * as lib_auth from "../lib/auth.js";
import type * as orders from "../orders.js";
import type * as schedule from "../schedule.js";
import type * as seats from "../seats.js";
import type * as shared_venue from "../shared/venue.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "data/festivals": typeof data_festivals;
  favorites: typeof favorites;
  festivals: typeof festivals;
  "lib/auth": typeof lib_auth;
  orders: typeof orders;
  schedule: typeof schedule;
  seats: typeof seats;
  "shared/venue": typeof shared_venue;
  users: typeof users;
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
