/// mixins/bus-locator-api.mo — Public API endpoints for the Bus Locator System.
///
/// Authorization guards:
///   #admin  → create/update/delete buses, routes, drivers; seed data; simulate GPS
///   #user   → driver: update own live location, update bus status
///   public  → list/get buses, routes, live locations, ETA, nearest stop
///
/// All state is injected via mixin parameters from main.mo.
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Lib "../lib/BusLocator";
import Types "../types/bus-locator-types";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  buses     : Lib.BusMap,
  routes    : Lib.RouteMap,
  drivers   : Lib.DriverMap,
  locations : Lib.LocationMap,
  stops     : Lib.StopMap,
) {
  // ─────────────────────────────────────────────────────────────────────────
  //  Bus Management  (admin only for writes)
  // ─────────────────────────────────────────────────────────────────────────

  /// Create a new bus. Requires admin role.
  ///
  /// Parameters:
  ///   payload — license_plate, capacity, model, manufacture_year
  ///
  /// Returns: #ok(Bus) or #err(msg)
  public shared ({ caller }) func create_bus(
    payload : Types.CreateBusPayload
  ) : async Common.Result<Types.Bus> {
    // Authorization: admin only
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create buses");
    };
    Lib.createBus(buses, payload, Time.now())
  };

  /// Update an existing bus record. Requires admin role.
  ///
  /// Parameters:
  ///   payload — full bus record fields including id
  ///
  /// Returns: #ok(Bus) or #err(msg) if not found
  public shared ({ caller }) func update_bus(
    payload : Types.UpdateBusPayload
  ) : async Common.Result<Types.Bus> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update buses");
    };
    Lib.updateBus(buses, payload)
  };

  /// Delete a bus by id. Requires admin role.
  ///
  /// Parameters:
  ///   bus_id — the id of the bus to remove
  ///
  /// Returns: #ok(()) or #err if not found
  public shared ({ caller }) func delete_bus(
    bus_id : Common.Id
  ) : async Common.Result<()> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete buses");
    };
    Lib.deleteBus(buses, bus_id)
  };

  /// Get a single bus by id. Available to all authenticated users.
  ///
  /// Parameters:
  ///   bus_id — the id to retrieve
  public query ({ caller }) func get_bus(
    bus_id : Common.Id
  ) : async Common.Result<Types.Bus> {
    Lib.getBus(buses, bus_id)
  };

  /// List all buses. Available to all users (including unauthenticated).
  public query ({ caller }) func list_buses() : async [Types.Bus] {
    Lib.listBuses(buses)
  };

  /// Assign (or unassign) a bus to a route. Requires admin role.
  ///
  /// Parameters:
  ///   bus_id   — the bus to assign
  ///   route_id — ?Id to assign, or null to clear the assignment
  ///
  /// Returns: updated Bus or error
  public shared ({ caller }) func assign_bus_to_route(
    bus_id   : Common.Id,
    route_id : ?Common.Id,
  ) : async Common.Result<Types.Bus> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can assign buses to routes");
    };
    Lib.assignBusToRoute(buses, bus_id, route_id)
  };

  /// Update the operational status of a bus.
  /// Requires driver (#user) or admin role.
  ///
  /// Parameters:
  ///   bus_id — the bus whose status to update
  ///   status — new BusStatus variant
  ///
  /// Returns: updated Bus or error
  public shared ({ caller }) func update_bus_status(
    bus_id : Common.Id,
    status : Types.BusStatus,
  ) : async Common.Result<Types.Bus> {
    // Both drivers (user role) and admins may change bus status
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only drivers or admins can update bus status");
    };
    Lib.updateBusStatus(buses, bus_id, status)
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Route Management  (admin only for writes)
  // ─────────────────────────────────────────────────────────────────────────

  /// Create a new route. Requires admin role.
  ///
  /// Parameters:
  ///   payload — route_number (unique), destination, ordered stops array
  ///
  /// Returns: #ok(Route) or #err on duplicate
  public shared ({ caller }) func create_route(
    payload : Types.CreateRoutePayload
  ) : async Common.Result<Types.Route> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create routes");
    };
    Lib.createRoute(routes, payload, Time.now())
  };

  /// Update an existing route. Requires admin role.
  ///
  /// Parameters:
  ///   payload — updated fields including route id
  ///
  /// Returns: updated Route or error
  public shared ({ caller }) func update_route(
    payload : Types.UpdateRoutePayload
  ) : async Common.Result<Types.Route> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update routes");
    };
    Lib.updateRoute(routes, payload)
  };

  /// Delete a route by id. Requires admin role.
  ///
  /// Parameters:
  ///   route_id — the id of the route to remove
  ///
  /// Returns: #ok(()) or #err
  public shared ({ caller }) func delete_route(
    route_id : Common.Id
  ) : async Common.Result<()> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete routes");
    };
    Lib.deleteRoute(routes, route_id)
  };

  /// Get a single route by id. Available to all users.
  public query ({ caller }) func get_route(
    route_id : Common.Id
  ) : async Common.Result<Types.Route> {
    Lib.getRoute(routes, route_id)
  };

  /// List all routes. Available to all users.
  public query ({ caller }) func list_routes() : async [Types.Route] {
    Lib.listRoutes(routes)
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Driver Management  (admin only)
  // ─────────────────────────────────────────────────────────────────────────

  /// Create a new driver record. Requires admin role.
  ///
  /// Parameters:
  ///   payload — name, email, phone, license_number, identity (Principal)
  ///
  /// Returns: new Driver or error on duplicate email
  public shared ({ caller }) func create_driver(
    payload : Types.CreateDriverPayload
  ) : async Common.Result<Types.Driver> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create driver records");
    };
    Lib.createDriver(drivers, payload, Time.now())
  };

  /// Update an existing driver record. Requires admin role.
  ///
  /// Parameters:
  ///   payload — updated driver fields including id
  ///
  /// Returns: updated Driver or error
  public shared ({ caller }) func update_driver(
    payload : Types.UpdateDriverPayload
  ) : async Common.Result<Types.Driver> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update driver records");
    };
    Lib.updateDriver(drivers, payload)
  };

  /// Delete a driver by id. Requires admin role.
  ///
  /// Parameters:
  ///   driver_id — the id of the driver to remove
  ///
  /// Returns: #ok(()) or #err
  public shared ({ caller }) func delete_driver(
    driver_id : Common.Id
  ) : async Common.Result<()> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete driver records");
    };
    Lib.deleteDriver(drivers, driver_id)
  };

  /// List all drivers. Requires admin role (contains PII).
  public query ({ caller }) func list_drivers() : async [Types.Driver] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can list driver records");
    };
    Lib.listDrivers(drivers)
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Live Location  (driver writes; any user reads)
  // ─────────────────────────────────────────────────────────────────────────

  /// Send a GPS update for a bus. Requires driver (#user) or admin role.
  ///
  /// Parameters:
  ///   payload — bus_id, lat, lng, optional altitude/accuracy, timestamp
  ///
  /// Returns: stored LiveLocation record
  public shared ({ caller }) func update_live_location(
    payload : Types.UpdateLocationPayload
  ) : async Common.Result<Types.LiveLocation> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only drivers or admins can update live locations");
    };
    Lib.updateLiveLocation(locations, payload, Time.now())
  };

  /// Get the current live location for a bus. Available to all users.
  ///
  /// Parameters:
  ///   bus_id — the bus whose location to retrieve
  ///
  /// Returns: LiveLocation or #err if no GPS fix recorded yet
  public query ({ caller }) func get_live_location(
    bus_id : Common.Id
  ) : async Common.Result<Types.LiveLocation> {
    Lib.getLiveLocation(locations, bus_id)
  };

  /// List live locations for all buses. Available to all users.
  public query ({ caller }) func list_live_locations() : async [Types.LiveLocation] {
    Lib.listLiveLocations(locations)
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  ETA & Nearest Stop  (any user)
  // ─────────────────────────────────────────────────────────────────────────

  /// Calculate estimated arrival time for a bus to reach a specific stop.
  ///
  /// Uses haversine straight-line distance ÷ 15 km/h assumed speed.
  ///
  /// Parameters:
  ///   bus_id  — the bus in motion
  ///   stop_id — the destination bus stop
  ///
  /// Returns: EtaResult with eta_seconds, distance_metres, and status
  public query ({ caller }) func calculate_eta(
    bus_id  : Common.Id,
    stop_id : Common.Id,
  ) : async Common.Result<Types.EtaResult> {
    Lib.calculateEta(locations, stops, bus_id, stop_id)
  };

  /// Find the bus stop nearest to the given GPS coordinates.
  ///
  /// Parameters:
  ///   lat — passenger's current latitude
  ///   lng — passenger's current longitude
  ///
  /// Returns: NearestStopResult with the closest BusStop and its distance
  public query ({ caller }) func get_nearest_bus_stop(
    lat : Float,
    lng : Float,
  ) : async Common.Result<Types.NearestStopResult> {
    Lib.getNearestBusStop(stops, { lat = lat; lng = lng })
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Demo / Viva Utilities
  // ─────────────────────────────────────────────────────────────────────────

  /// Populate the canister with realistic sample data for demonstration.
  ///
  /// Creates 2 routes, 3 buses, 2 drivers, 9 bus stops, and 2 initial
  /// live locations.  Safe to call once on a fresh canister.
  ///
  /// Requires admin role.
  ///
  /// Returns: #ok("Sample data seeded successfully") or #err
  public shared ({ caller }) func seed_sample_data() : async Common.Result<Text> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can seed sample data");
    };
    Lib.seedSampleData(buses, routes, drivers, locations, stops, Time.now());
    #ok("Sample data seeded successfully — 2 routes, 3 buses, 2 drivers, 9 stops")
  };

  /// Trigger one step of GPS simulation for all active buses.
  ///
  /// Each bus with an assigned route is moved slightly along its route
  /// using linear interpolation with ±0.0001° random drift.  Buses
  /// within 50 m of their target stop are advanced to the next stop.
  ///
  /// Requires admin role (or called by a timer).
  ///
  /// Returns: #ok(count) — number of buses updated, or #err
  public shared ({ caller }) func simulate_gps_updates() : async Common.Result<Nat> {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can trigger GPS simulation");
    };
    let count = Lib.simulateAllBusesGps(buses, routes, locations, Time.now());
    #ok(count)
  };
};
