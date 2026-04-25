/// bus-locator-types.mo — All domain-specific types for the Bus Locator System.
/// Covers buses, routes, drivers, live locations, and bus stops.
import Common "common";

module {
  // ─── Bus ─────────────────────────────────────────────────────────────────

  /// Operational status of a bus on its route
  public type BusStatus = {
    #OnTime;        // Running as per schedule
    #Delayed;       // Behind schedule
    #ArrivingSoon;  // Close to the next stop
    #OffDuty;       // Not currently in service
  };

  /// Core bus entity — stored keyed by id in the buses Map
  public type Bus = {
    id             : Common.Id;
    license_plate  : Text;          // e.g. "MH-12-AB-1234"
    capacity       : Nat;           // Passenger capacity
    model          : Text;          // e.g. "Tata Starbus"
    manufacture_year : Nat;         // e.g. 2019
    route_id       : ?Common.Id;    // Nullable — bus may not be assigned to a route
    status         : BusStatus;
    created_at     : Common.Timestamp;
  };

  /// Payload for creating a new bus (no id / created_at — generated server-side)
  public type CreateBusPayload = {
    license_plate  : Text;
    capacity       : Nat;
    model          : Text;
    manufacture_year : Nat;
  };

  /// Payload for updating an existing bus
  public type UpdateBusPayload = {
    id             : Common.Id;
    license_plate  : Text;
    capacity       : Nat;
    model          : Text;
    manufacture_year : Nat;
    route_id       : ?Common.Id;
    status         : BusStatus;
  };

  // ─── Route ───────────────────────────────────────────────────────────────

  /// A stop along a route with ordering info
  public type RouteStop = {
    id    : Common.Id;   // Unique stop id
    name  : Text;        // Human-readable name e.g. "Central Station"
    lat   : Float;
    lng   : Float;
    order : Nat;         // Position in the route (0-indexed)
  };

  /// A bus route connecting origin to destination via stops
  public type Route = {
    id           : Common.Id;
    route_number : Text;        // Unique route code e.g. "101A"
    destination  : Text;        // Final destination name
    stops        : [RouteStop]; // Ordered list of stops
    created_at   : Common.Timestamp;
  };

  /// Payload for creating a new route
  public type CreateRoutePayload = {
    route_number : Text;
    destination  : Text;
    stops        : [RouteStop];
  };

  /// Payload for updating an existing route
  public type UpdateRoutePayload = {
    id           : Common.Id;
    route_number : Text;
    destination  : Text;
    stops        : [RouteStop];
  };

  // ─── Driver ──────────────────────────────────────────────────────────────

  /// A registered bus driver
  public type Driver = {
    id              : Common.Id;
    name            : Text;
    email           : Text;
    phone           : Text;
    license_number  : Text;           // Driving licence number
    assigned_bus_id : ?Common.Id;     // Nullable — may not be assigned yet
    identity        : Principal;      // Internet Identity principal
    created_at      : Common.Timestamp;
  };

  /// Payload for creating a new driver
  public type CreateDriverPayload = {
    name           : Text;
    email          : Text;
    phone          : Text;
    license_number : Text;
    identity       : Principal;
  };

  /// Payload for updating a driver record
  public type UpdateDriverPayload = {
    id              : Common.Id;
    name            : Text;
    email           : Text;
    phone           : Text;
    license_number  : Text;
    assigned_bus_id : ?Common.Id;
  };

  // ─── LiveLocation ─────────────────────────────────────────────────────────

  /// Real-time GPS location snapshot for a bus
  public type LiveLocation = {
    bus_id     : Common.Id;
    lat        : Float;
    lng        : Float;
    altitude   : ?Float;   // Optional altitude in metres
    accuracy   : ?Float;   // Optional GPS accuracy in metres
    timestamp  : Common.Timestamp; // When the GPS reading was taken
    updated_at : Common.Timestamp; // When the record was last persisted
  };

  /// Payload sent by the driver app to update location
  public type UpdateLocationPayload = {
    bus_id    : Common.Id;
    lat       : Float;
    lng       : Float;
    altitude  : ?Float;
    accuracy  : ?Float;
    timestamp : Common.Timestamp;
  };

  // ─── BusStop ──────────────────────────────────────────────────────────────

  /// A physical bus stop on a route (normalised, separate from RouteStop)
  public type BusStop = {
    id             : Common.Id;
    route_id       : Common.Id;
    name           : Text;
    lat            : Float;
    lng            : Float;
    order_in_route : Nat;           // Ordering within the route
    created_at     : Common.Timestamp;
  };

  // ─── ETA ──────────────────────────────────────────────────────────────────

  /// Estimated time of arrival result
  public type EtaResult = {
    bus_id           : Common.Id;
    stop_id          : Common.Id;
    eta_seconds      : Nat;         // Seconds until arrival
    distance_metres  : Float;       // Straight-line distance
    status           : BusStatus;
  };

  /// Nearest bus stop result
  public type NearestStopResult = {
    stop        : BusStop;
    distance_metres : Float;
  };
};
