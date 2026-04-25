/**
 * mocks/backend.ts
 * Mock backend for visual QA and local frontend development.
 * Run with: VITE_USE_MOCK=true pnpm dev
 */

import { BusStatus, UserRole } from "../backend";
import type { backendInterface } from "../backend.d.ts";
import type { Principal } from "@icp-sdk/core/principal";

const now = BigInt(Date.now()) * BigInt(1_000_000);

export const mockBackend: backendInterface = {
  // ── Authorization ──────────────────────────────────────────────────────────
  async _initializeAccessControl(): Promise<void> {
    return;
  },
  async assignCallerUserRole(_user: Principal, _role: UserRole): Promise<void> {
    return;
  },
  async getCallerUserRole(): Promise<UserRole> {
    return UserRole.user;
  },
  async isCallerAdmin(): Promise<boolean> {
    return false;
  },

  // ── Buses ──────────────────────────────────────────────────────────────────
  async list_buses() {
    return [
      {
        id: "bus-001",
        license_plate: "MH-12-AB-1234",
        model: "Tata Starbus 12m",
        capacity: BigInt(52),
        manufacture_year: BigInt(2021),
        status: BusStatus.OnTime,
        route_id: "route-001",
        created_at: now,
      },
      {
        id: "bus-002",
        license_plate: "MH-12-CD-5678",
        model: "Ashok Leyland Viking",
        capacity: BigInt(48),
        manufacture_year: BigInt(2020),
        status: BusStatus.Delayed,
        route_id: "route-002",
        created_at: now,
      },
      {
        id: "bus-003",
        license_plate: "MH-12-EF-9012",
        model: "Volvo B9R",
        capacity: BigInt(56),
        manufacture_year: BigInt(2022),
        status: BusStatus.ArrivingSoon,
        route_id: "route-001",
        created_at: now,
      },
      {
        id: "bus-004",
        license_plate: "MH-12-GH-3456",
        model: "Tata Marcopolo",
        capacity: BigInt(44),
        manufacture_year: BigInt(2019),
        status: BusStatus.OffDuty,
        created_at: now,
      },
    ];
  },

  async get_bus(bus_id: string) {
    return {
      __kind__: "ok" as const,
      ok: {
        id: bus_id,
        license_plate: "MH-12-AB-1234",
        model: "Tata Starbus 12m",
        capacity: BigInt(52),
        manufacture_year: BigInt(2021),
        status: BusStatus.OnTime,
        route_id: "route-001",
        created_at: now,
      },
    };
  },

  async create_bus(payload) {
    return {
      __kind__: "ok" as const,
      ok: { id: "bus-new", ...payload, status: BusStatus.OffDuty, created_at: now },
    };
  },

  async update_bus(payload) {
    return { __kind__: "ok" as const, ok: { ...payload, created_at: now } };
  },

  async update_bus_status(bus_id, status) {
    return {
      __kind__: "ok" as const,
      ok: {
        id: bus_id,
        license_plate: "MH-12-AB-1234",
        model: "Tata Starbus 12m",
        capacity: BigInt(52),
        manufacture_year: BigInt(2021),
        status,
        route_id: "route-001",
        created_at: now,
      },
    };
  },

  async delete_bus(_bus_id) {
    return { __kind__: "ok" as const, ok: null };
  },

  async assign_bus_to_route(bus_id, route_id) {
    return {
      __kind__: "ok" as const,
      ok: {
        id: bus_id,
        license_plate: "MH-12-AB-1234",
        model: "Tata Starbus 12m",
        capacity: BigInt(52),
        manufacture_year: BigInt(2021),
        status: BusStatus.OnTime,
        route_id: route_id ?? undefined,
        created_at: now,
      },
    };
  },

  // ── Routes ─────────────────────────────────────────────────────────────────
  async list_routes() {
    return [
      {
        id: "route-001",
        route_number: "101",
        destination: "City Central",
        stops: [
          { id: "stop-1", name: "Railway Station", lat: 19.076, lng: 72.877, order: BigInt(1) },
          { id: "stop-2", name: "Market Square", lat: 19.082, lng: 72.883, order: BigInt(2) },
          { id: "stop-3", name: "City Central", lat: 19.090, lng: 72.891, order: BigInt(3) },
        ],
        created_at: now,
      },
      {
        id: "route-002",
        route_number: "205",
        destination: "Airport Terminal",
        stops: [
          { id: "stop-4", name: "Bus Depot", lat: 19.060, lng: 72.860, order: BigInt(1) },
          { id: "stop-5", name: "Highway Junction", lat: 19.050, lng: 72.850, order: BigInt(2) },
          { id: "stop-6", name: "Airport Terminal", lat: 19.030, lng: 72.830, order: BigInt(3) },
        ],
        created_at: now,
      },
    ];
  },

  async get_route(route_id) {
    return {
      __kind__: "ok" as const,
      ok: {
        id: route_id,
        route_number: "101",
        destination: "City Central",
        stops: [
          { id: "stop-1", name: "Railway Station", lat: 19.076, lng: 72.877, order: BigInt(1) },
        ],
        created_at: now,
      },
    };
  },

  async create_route(payload) {
    return { __kind__: "ok" as const, ok: { id: "route-new", ...payload, created_at: now } };
  },

  async update_route(payload) {
    return { __kind__: "ok" as const, ok: { ...payload, created_at: now } };
  },

  async delete_route(_route_id) {
    return { __kind__: "ok" as const, ok: null };
  },

  // ── Drivers ────────────────────────────────────────────────────────────────
  async list_drivers() {
    return [
      {
        id: "driver-001",
        name: "Rajesh Kumar",
        email: "rajesh.kumar@buslocator.app",
        phone: "+91-9876543210",
        license_number: "MH1420200012345",
        identity: "2vxsx-fae" as unknown as import("@icp-sdk/core/principal").Principal,
        assigned_bus_id: "bus-001",
        created_at: now,
      },
      {
        id: "driver-002",
        name: "Sunil Patil",
        email: "sunil.patil@buslocator.app",
        phone: "+91-9845678901",
        license_number: "MH1420210054321",
        identity: "aaaaa-aa" as unknown as import("@icp-sdk/core/principal").Principal,
        assigned_bus_id: "bus-002",
        created_at: now,
      },
    ];
  },

  async create_driver(payload) {
    return { __kind__: "ok" as const, ok: { id: "driver-new", ...payload, created_at: now } };
  },

  async update_driver(payload) {
    return {
      __kind__: "ok" as const,
      ok: {
        ...payload,
        identity: "2vxsx-fae" as unknown as import("@icp-sdk/core/principal").Principal,
        created_at: now,
      },
    };
  },

  async delete_driver(_driver_id) {
    return { __kind__: "ok" as const, ok: null };
  },

  // ── Live Locations ─────────────────────────────────────────────────────────
  async list_live_locations() {
    return [
      {
        bus_id: "bus-001",
        lat: 19.076,
        lng: 72.877,
        timestamp: now,
        updated_at: now,
      },
      {
        bus_id: "bus-002",
        lat: 19.065,
        lng: 72.862,
        timestamp: now,
        updated_at: now,
      },
      {
        bus_id: "bus-003",
        lat: 19.082,
        lng: 72.883,
        timestamp: now,
        updated_at: now,
      },
    ];
  },

  async get_live_location(bus_id) {
    return {
      __kind__: "ok" as const,
      ok: {
        bus_id,
        lat: 19.076,
        lng: 72.877,
        timestamp: now,
        updated_at: now,
      },
    };
  },

  async update_live_location(payload) {
    return {
      __kind__: "ok" as const,
      ok: { ...payload, updated_at: now },
    };
  },

  // ── ETA & Stops ────────────────────────────────────────────────────────────
  async calculate_eta(bus_id, stop_id) {
    return {
      __kind__: "ok" as const,
      ok: {
        bus_id,
        stop_id,
        eta_seconds: BigInt(420),
        distance_metres: 1200,
        status: BusStatus.OnTime,
      },
    };
  },

  async get_nearest_bus_stop(_lat, _lng) {
    return {
      __kind__: "ok" as const,
      ok: {
        stop: {
          id: "stop-1",
          name: "Railway Station",
          lat: 19.076,
          lng: 72.877,
          route_id: "route-001",
          order_in_route: BigInt(1),
          created_at: now,
        },
        distance_metres: 350,
      },
    };
  },

  // ── Demo Helpers ───────────────────────────────────────────────────────────
  async seed_sample_data() {
    return { __kind__: "ok" as const, ok: "Sample data seeded successfully. 4 buses, 2 routes, 2 drivers added." };
  },

  async simulate_gps_updates() {
    return { __kind__: "ok" as const, ok: BigInt(3) };
  },
};
