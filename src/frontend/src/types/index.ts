/**
 * types/index.ts
 * Shared TypeScript interfaces for the Bus Locator System.
 * BusStatus and UserRole enums are re-exported from the backend.
 */

import type { Principal } from "@icp-sdk/core/principal";

// ─── Re-export enums from backend (ensures type compatibility with canister) ─
export { BusStatus, UserRole } from "../backend";
import type { BusStatus } from "../backend";

export type Id = string;
export type Timestamp = bigint;

// ─── Bus ─────────────────────────────────────────────────────────────────────

export interface Bus {
  id: Id;
  license_plate: string;
  model: string;
  capacity: bigint;
  manufacture_year: bigint;
  status: BusStatus;
  route_id?: Id;
  created_at: Timestamp;
}

export interface CreateBusPayload {
  license_plate: string;
  model: string;
  capacity: bigint;
  manufacture_year: bigint;
}

export interface UpdateBusPayload {
  id: Id;
  license_plate: string;
  model: string;
  capacity: bigint;
  manufacture_year: bigint;
  status: BusStatus;
  route_id?: Id;
}

// ─── Route ───────────────────────────────────────────────────────────────────

/** A single stop within a route (ordered) */
export interface RouteStop {
  id: Id;
  name: string;
  lat: number;
  lng: number;
  order: bigint;
}

export interface Route {
  id: Id;
  route_number: string;
  destination: string;
  stops: RouteStop[];
  created_at: Timestamp;
}

export interface CreateRoutePayload {
  route_number: string;
  destination: string;
  stops: RouteStop[];
}

export interface UpdateRoutePayload {
  id: Id;
  route_number: string;
  destination: string;
  stops: RouteStop[];
}

// ─── Driver ──────────────────────────────────────────────────────────────────

export interface Driver {
  id: Id;
  name: string;
  email: string;
  phone: string;
  license_number: string;
  identity: Principal;
  assigned_bus_id?: Id;
  created_at: Timestamp;
}

export interface CreateDriverPayload {
  name: string;
  email: string;
  phone: string;
  license_number: string;
  identity: Principal;
}

export interface UpdateDriverPayload {
  id: Id;
  name: string;
  email: string;
  phone: string;
  license_number: string;
  assigned_bus_id?: Id;
}

// ─── Live Location ────────────────────────────────────────────────────────────

export interface LiveLocation {
  bus_id: Id;
  lat: number;
  lng: number;
  altitude?: number;
  accuracy?: number;
  timestamp: Timestamp;
  updated_at: Timestamp;
}

export interface UpdateLocationPayload {
  bus_id: Id;
  lat: number;
  lng: number;
  altitude?: number;
  accuracy?: number;
  timestamp: Timestamp;
}

// ─── Bus Stop ─────────────────────────────────────────────────────────────────

export interface BusStop {
  id: Id;
  name: string;
  lat: number;
  lng: number;
  route_id: Id;
  order_in_route: bigint;
  created_at: Timestamp;
}

export interface NearestStopResult {
  stop: BusStop;
  distance_metres: number;
}

// ─── ETA ──────────────────────────────────────────────────────────────────────

export interface EtaResult {
  bus_id: Id;
  stop_id: Id;
  eta_seconds: bigint;
  distance_metres: number;
  status: BusStatus;
}

// ─── Result helpers ──────────────────────────────────────────────────────────

/** Unwrap a Result variant from the backend */
export function unwrapResult<T>(
  result: { __kind__: "ok"; ok: T } | { __kind__: "err"; err: string },
): T {
  if (result.__kind__ === "err") throw new Error(result.err);
  return result.ok;
}
