/**
 * services/busService.ts
 * Typed wrapper layer for all canister calls.
 * Components/hooks import from here — never call actor directly in components.
 */

import type { backendInterface } from "../backend";
import {
  type Bus,
  type BusStatus,
  type CreateBusPayload,
  type CreateDriverPayload,
  type CreateRoutePayload,
  type Driver,
  type EtaResult,
  type LiveLocation,
  type NearestStopResult,
  type Route,
  type UpdateBusPayload,
  type UpdateDriverPayload,
  type UpdateLocationPayload,
  type UpdateRoutePayload,
  unwrapResult,
} from "../types";

type Actor = backendInterface;

// ─── Buses ───────────────────────────────────────────────────────────────────

/** Fetch all buses from the canister */
export async function fetchBuses(actor: Actor): Promise<Bus[]> {
  return actor.list_buses();
}

/** Create a new bus */
export async function createBus(
  actor: Actor,
  payload: CreateBusPayload,
): Promise<Bus> {
  return unwrapResult(await actor.create_bus(payload));
}

/** Update an existing bus */
export async function updateBus(
  actor: Actor,
  payload: UpdateBusPayload,
): Promise<Bus> {
  return unwrapResult(await actor.update_bus(payload));
}

/** Delete a bus by ID */
export async function deleteBus(actor: Actor, busId: string): Promise<void> {
  unwrapResult(await actor.delete_bus(busId));
}

/** Assign a bus to a route (pass null to unassign) */
export async function assignBusToRoute(
  actor: Actor,
  busId: string,
  routeId: string | null,
): Promise<Bus> {
  return unwrapResult(await actor.assign_bus_to_route(busId, routeId));
}

/** Update bus operational status */
export async function updateBusStatus(
  actor: Actor,
  busId: string,
  status: BusStatus,
): Promise<Bus> {
  return unwrapResult(await actor.update_bus_status(busId, status));
}

// ─── Routes ──────────────────────────────────────────────────────────────────

/** Fetch all routes */
export async function fetchRoutes(actor: Actor): Promise<Route[]> {
  return actor.list_routes();
}

/** Create a new route */
export async function createRoute(
  actor: Actor,
  payload: CreateRoutePayload,
): Promise<Route> {
  return unwrapResult(await actor.create_route(payload));
}

/** Update an existing route */
export async function updateRoute(
  actor: Actor,
  payload: UpdateRoutePayload,
): Promise<Route> {
  return unwrapResult(await actor.update_route(payload));
}

/** Delete a route by ID */
export async function deleteRoute(
  actor: Actor,
  routeId: string,
): Promise<void> {
  unwrapResult(await actor.delete_route(routeId));
}

// ─── Drivers ─────────────────────────────────────────────────────────────────

/** Fetch all drivers */
export async function fetchDrivers(actor: Actor): Promise<Driver[]> {
  return actor.list_drivers();
}

/** Create a new driver */
export async function createDriver(
  actor: Actor,
  payload: CreateDriverPayload,
): Promise<Driver> {
  return unwrapResult(await actor.create_driver(payload));
}

/** Update driver info */
export async function updateDriver(
  actor: Actor,
  payload: UpdateDriverPayload,
): Promise<Driver> {
  return unwrapResult(await actor.update_driver(payload));
}

/** Delete a driver by ID */
export async function deleteDriver(
  actor: Actor,
  driverId: string,
): Promise<void> {
  unwrapResult(await actor.delete_driver(driverId));
}

// ─── Live Locations ───────────────────────────────────────────────────────────

/** Fetch all live locations (used by admin/passenger map) */
export async function fetchLiveLocations(
  actor: Actor,
): Promise<LiveLocation[]> {
  return actor.list_live_locations();
}

/** Driver pushes a GPS update */
export async function updateLiveLocation(
  actor: Actor,
  payload: UpdateLocationPayload,
): Promise<LiveLocation> {
  return unwrapResult(await actor.update_live_location(payload));
}

// ─── ETA & Stops ─────────────────────────────────────────────────────────────

/** Calculate ETA for a bus reaching a specific stop */
export async function calculateEta(
  actor: Actor,
  busId: string,
  stopId: string,
): Promise<EtaResult> {
  return unwrapResult(await actor.calculate_eta(busId, stopId));
}

/** Find the nearest bus stop to given coordinates */
export async function getNearestBusStop(
  actor: Actor,
  lat: number,
  lng: number,
): Promise<NearestStopResult> {
  return unwrapResult(await actor.get_nearest_bus_stop(lat, lng));
}

// ─── Demo Helpers ─────────────────────────────────────────────────────────────

/** Seed sample data for demo/viva */
export async function seedSampleData(actor: Actor): Promise<string> {
  return unwrapResult(await actor.seed_sample_data());
}

/** Trigger backend GPS simulation (moves buses along routes) */
export async function simulateGpsUpdates(actor: Actor): Promise<bigint> {
  return unwrapResult(await actor.simulate_gps_updates());
}
