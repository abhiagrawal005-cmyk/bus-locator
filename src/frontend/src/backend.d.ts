import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateRoutePayload {
    id: Id;
    destination: string;
    route_number: string;
    stops: Array<RouteStop>;
}
export type Timestamp = bigint;
export type Result_2 = {
    __kind__: "ok";
    ok: Driver;
} | {
    __kind__: "err";
    err: string;
};
export interface CreateDriverPayload {
    license_number: string;
    name: string;
    email: string;
    identity: Principal;
    phone: string;
}
export type Result_5 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: LiveLocation;
} | {
    __kind__: "err";
    err: string;
};
export interface EtaResult {
    status: BusStatus;
    distance_metres: number;
    stop_id: Id;
    eta_seconds: bigint;
    bus_id: Id;
}
export type Result_4 = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface Bus {
    id: Id;
    status: BusStatus;
    model: string;
    route_id?: Id;
    created_at: Timestamp;
    license_plate: string;
    capacity: bigint;
    manufacture_year: bigint;
}
export type Result_7 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface CreateRoutePayload {
    destination: string;
    route_number: string;
    stops: Array<RouteStop>;
}
export interface Route {
    id: Id;
    destination: string;
    route_number: string;
    created_at: Timestamp;
    stops: Array<RouteStop>;
}
export interface UpdateLocationPayload {
    lat: number;
    lng: number;
    altitude?: number;
    timestamp: Timestamp;
    bus_id: Id;
    accuracy?: number;
}
export interface LiveLocation {
    lat: number;
    lng: number;
    updated_at: Timestamp;
    altitude?: number;
    timestamp: Timestamp;
    bus_id: Id;
    accuracy?: number;
}
export type Result_6 = {
    __kind__: "ok";
    ok: NearestStopResult;
} | {
    __kind__: "err";
    err: string;
};
export interface Driver {
    id: Id;
    license_number: string;
    name: string;
    created_at: Timestamp;
    email: string;
    assigned_bus_id?: Id;
    identity: Principal;
    phone: string;
}
export interface UpdateDriverPayload {
    id: Id;
    license_number: string;
    name: string;
    email: string;
    assigned_bus_id?: Id;
    phone: string;
}
export interface BusStop {
    id: Id;
    lat: number;
    lng: number;
    order_in_route: bigint;
    name: string;
    route_id: Id;
    created_at: Timestamp;
}
export interface UpdateBusPayload {
    id: Id;
    status: BusStatus;
    model: string;
    route_id?: Id;
    license_plate: string;
    capacity: bigint;
    manufacture_year: bigint;
}
export interface CreateBusPayload {
    model: string;
    license_plate: string;
    capacity: bigint;
    manufacture_year: bigint;
}
export type Result = {
    __kind__: "ok";
    ok: Route;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: Bus;
} | {
    __kind__: "err";
    err: string;
};
export interface RouteStop {
    id: Id;
    lat: number;
    lng: number;
    order: bigint;
    name: string;
}
export type Result_8 = {
    __kind__: "ok";
    ok: EtaResult;
} | {
    __kind__: "err";
    err: string;
};
export type Id = string;
export interface NearestStopResult {
    distance_metres: number;
    stop: BusStop;
}
export enum BusStatus {
    OnTime = "OnTime",
    ArrivingSoon = "ArrivingSoon",
    OffDuty = "OffDuty",
    Delayed = "Delayed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
/**
 * / main.mo — Composition root for the Bus Locator System.
 * / Wires stable state containers and includes all mixins.
 * / NO business logic lives here — only state declarations and mixin inclusion.
 */
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assign_bus_to_route(bus_id: Id, route_id: Id | null): Promise<Result_3>;
    calculate_eta(bus_id: Id, stop_id: Id): Promise<Result_8>;
    create_bus(payload: CreateBusPayload): Promise<Result_3>;
    create_driver(payload: CreateDriverPayload): Promise<Result_2>;
    create_route(payload: CreateRoutePayload): Promise<Result>;
    delete_bus(bus_id: Id): Promise<Result_7>;
    delete_driver(driver_id: Id): Promise<Result_7>;
    delete_route(route_id: Id): Promise<Result_7>;
    getCallerUserRole(): Promise<UserRole>;
    get_bus(bus_id: Id): Promise<Result_3>;
    get_live_location(bus_id: Id): Promise<Result_1>;
    get_nearest_bus_stop(lat: number, lng: number): Promise<Result_6>;
    get_route(route_id: Id): Promise<Result>;
    isCallerAdmin(): Promise<boolean>;
    list_buses(): Promise<Array<Bus>>;
    list_drivers(): Promise<Array<Driver>>;
    list_live_locations(): Promise<Array<LiveLocation>>;
    list_routes(): Promise<Array<Route>>;
    seed_sample_data(): Promise<Result_5>;
    simulate_gps_updates(): Promise<Result_4>;
    update_bus(payload: UpdateBusPayload): Promise<Result_3>;
    update_bus_status(bus_id: Id, status: BusStatus): Promise<Result_3>;
    update_driver(payload: UpdateDriverPayload): Promise<Result_2>;
    update_live_location(payload: UpdateLocationPayload): Promise<Result_1>;
    update_route(payload: UpdateRoutePayload): Promise<Result>;
}
