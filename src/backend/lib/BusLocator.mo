/// lib/BusLocator.mo — Domain logic for the Bus Locator System.
/// Pure functions that operate on the shared state containers.
/// All business logic lives here; mixins delegate to these functions.
///
/// GPS simulation uses linear interpolation between route stops with ±0.0001°
/// random drift.  The haversine formula is used for all distance calculations.
/// Assumed average bus speed for ETA is 15 km/h.
import Map "mo:core/Map";
import Array "mo:core/Array";
import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Types "../types/bus-locator-types";
import Common "../types/common";

module {
  // ─────────────────────────────────────────────────────────────────────────
  //  Type aliases for state containers (injected from main.mo)
  // ─────────────────────────────────────────────────────────────────────────
  public type BusMap       = Map.Map<Common.Id, Types.Bus>;
  public type RouteMap     = Map.Map<Common.Id, Types.Route>;
  public type DriverMap    = Map.Map<Common.Id, Types.Driver>;
  public type LocationMap  = Map.Map<Common.Id, Types.LiveLocation>;
  public type StopMap      = Map.Map<Common.Id, Types.BusStop>;

  // ─────────────────────────────────────────────────────────────────────────
  //  Internal counter for auto-incrementing numeric IDs
  // ─────────────────────────────────────────────────────────────────────────

  /// Simple sequential ID generator.
  /// Converts a Nat to a zero-padded 6-character string for readability.
  func makeId(n : Nat) : Common.Id {
    let s = n.toText();
    s
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Bus domain functions
  // ─────────────────────────────────────────────────────────────────────────

  /// Create a new bus record and store it in the buses map.
  ///
  /// Parameters:
  ///   buses   - mutable map of all buses, keyed by id
  ///   payload - creation fields (license_plate, capacity, model, year)
  ///   now     - server timestamp in nanoseconds
  ///
  /// Returns:
  ///   #ok(Bus)  — the newly created bus record
  ///   #err(msg) — if a bus with the same license plate already exists
  public func createBus(
    buses   : BusMap,
    payload : Types.CreateBusPayload,
    now     : Common.Timestamp,
  ) : Common.Result<Types.Bus> {
    // Check for duplicate license plates to maintain uniqueness
    let existing = buses.entries().find(func((_, b)) {
      b.license_plate == payload.license_plate
    });
    switch (existing) {
      case (?(_, _)) {
        #err("A bus with license plate '" # payload.license_plate # "' already exists")
      };
      case null {
        // Generate a stable ID from the current map size + 1
        let id = makeId(buses.size() + 1);
        let bus : Types.Bus = {
          id             = id;
          license_plate  = payload.license_plate;
          capacity       = payload.capacity;
          model          = payload.model;
          manufacture_year = payload.manufacture_year;
          route_id       = null;          // Unassigned on creation
          status         = #OffDuty;      // Default status
          created_at     = now;
        };
        buses.add(id, bus);
        #ok(bus)
      };
    }
  };

  /// Update an existing bus record.
  ///
  /// Parameters:
  ///   buses   - mutable map of all buses
  ///   payload - updated fields including the bus id
  ///
  /// Returns:
  ///   #ok(Bus)  — the updated bus record
  ///   #err(msg) — if the bus id is not found
  public func updateBus(
    buses   : BusMap,
    payload : Types.UpdateBusPayload,
  ) : Common.Result<Types.Bus> {
    switch (buses.get(payload.id)) {
      case null { #err("Bus not found: " # payload.id) };
      case (?existing) {
        // Use record spread to update only the changed fields
        let updated : Types.Bus = {
          existing with
          license_plate    = payload.license_plate;
          capacity         = payload.capacity;
          model            = payload.model;
          manufacture_year = payload.manufacture_year;
          route_id         = payload.route_id;
          status           = payload.status;
        };
        buses.add(payload.id, updated);
        #ok(updated)
      };
    }
  };

  /// Delete a bus by id, removing it from the buses map.
  ///
  /// Parameters:
  ///   buses  - mutable map of all buses
  ///   bus_id - the id of the bus to delete
  ///
  /// Returns:
  ///   #ok(()) — deletion succeeded
  ///   #err    — bus not found
  public func deleteBus(
    buses  : BusMap,
    bus_id : Common.Id,
  ) : Common.Result<()> {
    switch (buses.get(bus_id)) {
      case null { #err("Bus not found: " # bus_id) };
      case (?_) {
        buses.remove(bus_id);
        #ok(())
      };
    }
  };

  /// Retrieve a single bus by id.
  ///
  /// Parameters:
  ///   buses  - the buses map
  ///   bus_id - the id to look up
  ///
  /// Returns:
  ///   #ok(Bus) or #err if not found
  public func getBus(
    buses  : BusMap,
    bus_id : Common.Id,
  ) : Common.Result<Types.Bus> {
    switch (buses.get(bus_id)) {
      case null { #err("Bus not found: " # bus_id) };
      case (?bus) { #ok(bus) };
    }
  };

  /// List all buses as an immutable array for the public API.
  ///
  /// Parameters:
  ///   buses - the buses map
  ///
  /// Returns: array of all Bus records (order not guaranteed)
  public func listBuses(buses : BusMap) : [Types.Bus] {
    buses.values().toArray()
  };

  /// Assign a bus to a route (or clear the assignment with null).
  ///
  /// Parameters:
  ///   buses    - mutable buses map
  ///   bus_id   - target bus
  ///   route_id - ?Id to assign, or null to unassign
  ///
  /// Returns updated Bus or error
  public func assignBusToRoute(
    buses    : BusMap,
    bus_id   : Common.Id,
    route_id : ?Common.Id,
  ) : Common.Result<Types.Bus> {
    switch (buses.get(bus_id)) {
      case null { #err("Bus not found: " # bus_id) };
      case (?existing) {
        let updated : Types.Bus = { existing with route_id = route_id };
        buses.add(bus_id, updated);
        #ok(updated)
      };
    }
  };

  /// Update the operational status of a bus.
  ///
  /// Parameters:
  ///   buses  - mutable buses map
  ///   bus_id - target bus
  ///   status - new BusStatus variant
  ///
  /// Returns updated Bus or error
  public func updateBusStatus(
    buses  : BusMap,
    bus_id : Common.Id,
    status : Types.BusStatus,
  ) : Common.Result<Types.Bus> {
    switch (buses.get(bus_id)) {
      case null { #err("Bus not found: " # bus_id) };
      case (?existing) {
        let updated : Types.Bus = { existing with status = status };
        buses.add(bus_id, updated);
        #ok(updated)
      };
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Route domain functions
  // ─────────────────────────────────────────────────────────────────────────

  /// Create a new route.
  ///
  /// Parameters:
  ///   routes  - mutable routes map
  ///   payload - route_number, destination, and ordered stops array
  ///   now     - server timestamp
  ///
  /// Returns:
  ///   #ok(Route) — newly created route
  ///   #err       — duplicate route_number detected
  public func createRoute(
    routes  : RouteMap,
    payload : Types.CreateRoutePayload,
    now     : Common.Timestamp,
  ) : Common.Result<Types.Route> {
    // Enforce unique route numbers (e.g. "101A")
    let duplicate = routes.entries().find(func((_, r)) {
      r.route_number == payload.route_number
    });
    switch (duplicate) {
      case (?(_, _)) {
        #err("Route number '" # payload.route_number # "' already exists")
      };
      case null {
        let id = makeId(routes.size() + 1);
        let route : Types.Route = {
          id           = id;
          route_number = payload.route_number;
          destination  = payload.destination;
          stops        = payload.stops;
          created_at   = now;
        };
        routes.add(id, route);
        #ok(route)
      };
    }
  };

  /// Update an existing route.
  ///
  /// Parameters:
  ///   routes  - mutable routes map
  ///   payload - updated fields including route id
  ///
  /// Returns updated Route or error if not found
  public func updateRoute(
    routes  : RouteMap,
    payload : Types.UpdateRoutePayload,
  ) : Common.Result<Types.Route> {
    switch (routes.get(payload.id)) {
      case null { #err("Route not found: " # payload.id) };
      case (?existing) {
        let updated : Types.Route = {
          existing with
          route_number = payload.route_number;
          destination  = payload.destination;
          stops        = payload.stops;
        };
        routes.add(payload.id, updated);
        #ok(updated)
      };
    }
  };

  /// Delete a route by id.
  ///
  /// Parameters:
  ///   routes   - mutable routes map
  ///   route_id - id of the route to remove
  ///
  /// Returns #ok(()) or #err if not found
  public func deleteRoute(
    routes   : RouteMap,
    route_id : Common.Id,
  ) : Common.Result<()> {
    switch (routes.get(route_id)) {
      case null { #err("Route not found: " # route_id) };
      case (?_) {
        routes.remove(route_id);
        #ok(())
      };
    }
  };

  /// Retrieve a single route by id.
  public func getRoute(
    routes   : RouteMap,
    route_id : Common.Id,
  ) : Common.Result<Types.Route> {
    switch (routes.get(route_id)) {
      case null { #err("Route not found: " # route_id) };
      case (?route) { #ok(route) };
    }
  };

  /// List all routes as an array.
  public func listRoutes(routes : RouteMap) : [Types.Route] {
    routes.values().toArray()
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Driver domain functions
  // ─────────────────────────────────────────────────────────────────────────

  /// Create a new driver profile.
  ///
  /// Parameters:
  ///   drivers - mutable drivers map
  ///   payload - name, email, phone, license_number, identity (Principal)
  ///   now     - server timestamp
  ///
  /// Returns new Driver or error on duplicate email
  public func createDriver(
    drivers : DriverMap,
    payload : Types.CreateDriverPayload,
    now     : Common.Timestamp,
  ) : Common.Result<Types.Driver> {
    // Prevent duplicate email registrations
    let dup = drivers.entries().find(func((_, d)) {
      d.email == payload.email
    });
    switch (dup) {
      case (?(_, _)) {
        #err("A driver with email '" # payload.email # "' already exists")
      };
      case null {
        let id = makeId(drivers.size() + 1);
        let driver : Types.Driver = {
          id              = id;
          name            = payload.name;
          email           = payload.email;
          phone           = payload.phone;
          license_number  = payload.license_number;
          assigned_bus_id = null;         // Not assigned on creation
          identity        = payload.identity;
          created_at      = now;
        };
        drivers.add(id, driver);
        #ok(driver)
      };
    }
  };

  /// Update an existing driver record.
  ///
  /// Parameters:
  ///   drivers - mutable drivers map
  ///   payload - updated fields including driver id
  ///
  /// Returns updated Driver or error
  public func updateDriver(
    drivers : DriverMap,
    payload : Types.UpdateDriverPayload,
  ) : Common.Result<Types.Driver> {
    switch (drivers.get(payload.id)) {
      case null { #err("Driver not found: " # payload.id) };
      case (?existing) {
        let updated : Types.Driver = {
          existing with
          name            = payload.name;
          email           = payload.email;
          phone           = payload.phone;
          license_number  = payload.license_number;
          assigned_bus_id = payload.assigned_bus_id;
        };
        drivers.add(payload.id, updated);
        #ok(updated)
      };
    }
  };

  /// Delete a driver by id.
  public func deleteDriver(
    drivers   : DriverMap,
    driver_id : Common.Id,
  ) : Common.Result<()> {
    switch (drivers.get(driver_id)) {
      case null { #err("Driver not found: " # driver_id) };
      case (?_) {
        drivers.remove(driver_id);
        #ok(())
      };
    }
  };

  /// List all drivers.
  public func listDrivers(drivers : DriverMap) : [Types.Driver] {
    drivers.values().toArray()
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  LiveLocation domain functions
  // ─────────────────────────────────────────────────────────────────────────

  /// Store or overwrite the live GPS location for a bus.
  ///
  /// Parameters:
  ///   locations - mutable location map (keyed by bus_id)
  ///   payload   - GPS reading from driver app
  ///   now       - server timestamp for updated_at
  ///
  /// Returns stored LiveLocation record
  public func updateLiveLocation(
    locations : LocationMap,
    payload   : Types.UpdateLocationPayload,
    now       : Common.Timestamp,
  ) : Common.Result<Types.LiveLocation> {
    let loc : Types.LiveLocation = {
      bus_id     = payload.bus_id;
      lat        = payload.lat;
      lng        = payload.lng;
      altitude   = payload.altitude;
      accuracy   = payload.accuracy;
      timestamp  = payload.timestamp;
      updated_at = now;
    };
    // Keyed by bus_id so each bus has exactly one live location entry
    locations.add(payload.bus_id, loc);
    #ok(loc)
  };

  /// Retrieve the current live location for a bus.
  ///
  /// Parameters:
  ///   locations - location map
  ///   bus_id    - the bus to look up
  ///
  /// Returns LiveLocation or error if no position is recorded yet
  public func getLiveLocation(
    locations : LocationMap,
    bus_id    : Common.Id,
  ) : Common.Result<Types.LiveLocation> {
    switch (locations.get(bus_id)) {
      case null { #err("No live location found for bus: " # bus_id) };
      case (?loc) { #ok(loc) };
    }
  };

  /// List live locations for all buses.
  public func listLiveLocations(locations : LocationMap) : [Types.LiveLocation] {
    locations.values().toArray()
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Haversine distance calculation
  // ─────────────────────────────────────────────────────────────────────────

  /// Compute the great-circle distance in metres between two lat/lng coordinates
  /// using the Haversine formula.
  ///
  /// Parameters:
  ///   a - first coordinate { lat, lng } in decimal degrees
  ///   b - second coordinate { lat, lng } in decimal degrees
  ///
  /// Returns: distance in metres (Float)
  ///
  /// Formula explanation:
  ///   a = sin²(Δlat/2) + cos(lat1)·cos(lat2)·sin²(Δlng/2)
  ///   c = 2·atan2(√a, √(1−a))
  ///   d = R·c   where R = 6371000 m (mean Earth radius)
  public func haversineDistance(a : Common.Coordinates, b : Common.Coordinates) : Float {
    let earthRadius : Float = 6_371_000.0; // metres

    // Convert degrees to radians
    let toRad = func(deg : Float) : Float { deg * 3.14159265358979 / 180.0 };

    let lat1 = toRad(a.lat);
    let lat2 = toRad(b.lat);
    let dLat = toRad(b.lat - a.lat);
    let dLng = toRad(b.lng - a.lng);

    let sinHalfDLat = Float.sin(dLat / 2.0);
    let sinHalfDLng = Float.sin(dLng / 2.0);

    let hav = sinHalfDLat * sinHalfDLat
            + Float.cos(lat1) * Float.cos(lat2) * sinHalfDLng * sinHalfDLng;

    let c = 2.0 * Float.arctan2(Float.sqrt(hav), Float.sqrt(1.0 - hav));
    earthRadius * c
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  ETA calculation
  // ─────────────────────────────────────────────────────────────────────────

  /// Estimate arrival time (in seconds) from the bus's current location to a stop.
  ///
  /// Algorithm:
  ///   1. Look up bus's current LiveLocation
  ///   2. Look up the target BusStop coordinates
  ///   3. Compute straight-line haversine distance
  ///   4. Divide by assumed average speed (15 km/h = 4.1667 m/s)
  ///   5. Derive BusStatus from ETA:
  ///        <60 s  → #ArrivingSoon
  ///        <300 s → #OnTime
  ///        else   → #Delayed
  ///
  /// Parameters:
  ///   locations - live location map
  ///   stops     - bus stop map
  ///   bus_id    - the bus whose ETA we want
  ///   stop_id   - the destination stop
  ///
  /// Returns EtaResult or error
  public func calculateEta(
    locations : LocationMap,
    stops     : StopMap,
    bus_id    : Common.Id,
    stop_id   : Common.Id,
  ) : Common.Result<Types.EtaResult> {
    // Retrieve bus location
    let locResult = getLiveLocation(locations, bus_id);
    switch (locResult) {
      case (#err(e)) { return #err(e) };
      case (#ok(loc)) {
        // Retrieve target stop
        switch (stops.get(stop_id)) {
          case null { #err("Bus stop not found: " # stop_id) };
          case (?stop) {
            let busCoords  : Common.Coordinates = { lat = loc.lat;   lng = loc.lng   };
            let stopCoords : Common.Coordinates = { lat = stop.lat;  lng = stop.lng  };
            let dist = haversineDistance(busCoords, stopCoords);

            // Average bus speed: 15 km/h = 15000/3600 m/s ≈ 4.1667 m/s
            let speedMps : Float = 15_000.0 / 3_600.0;
            let etaSecsFloat = dist / speedMps;
            // Convert Float seconds to Nat (round up)
            let etaNat : Nat = (etaSecsFloat + 0.5).toInt().toNat();

            // Derive human-readable status from ETA
            let status : Types.BusStatus =
              if (etaNat < 60)       { #ArrivingSoon }
              else if (etaNat < 300) { #OnTime }
              else                   { #Delayed };

            #ok({
              bus_id          = bus_id;
              stop_id         = stop_id;
              eta_seconds     = etaNat;
              distance_metres = dist;
              status          = status;
            })
          };
        }
      };
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Nearest bus stop
  // ─────────────────────────────────────────────────────────────────────────

  /// Find the next stop in route order based on the bus's current position.
  /// For passenger queries, returns the stop closest to the provided coordinates.
  ///
  /// Parameters:
  ///   stops  - all bus stops (any route)
  ///   coords - the passenger's (or bus's) current coordinates
  ///
  /// Returns:
  ///   #ok(NearestStopResult) — the nearest stop and its distance
  ///   #err — no stops exist yet
  public func getNearestBusStop(
    stops  : StopMap,
    coords : Common.Coordinates,
  ) : Common.Result<Types.NearestStopResult> {
    // Iterate over all stops to find the minimum haversine distance
    var bestStop : ?Types.BusStop = null;
    var bestDist : Float = 999_999_999.0; // large sentinel

    stops.forEach(func(_, stop) {
      let d = haversineDistance(coords, { lat = stop.lat; lng = stop.lng });
      if (d < bestDist) {
        bestDist := d;
        bestStop := ?stop;
      };
    });

    switch (bestStop) {
      case null { #err("No bus stops found") };
      case (?stop) {
        #ok({ stop = stop; distance_metres = bestDist })
      };
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  GPS Simulation
  // ─────────────────────────────────────────────────────────────────────────

  /// Simulate one GPS tick for a bus.
  ///
  /// Algorithm (linear interpolation + drift):
  ///   1. Retrieve bus and its assigned route (error if none)
  ///   2. Get the bus's last known location (or start at stop 0)
  ///   3. Determine the current target stop (next in route order)
  ///   4. Interpolate the bus position 5% of the way toward the target stop
  ///      so a bus moving at ~15 km/h advances visibly each simulated tick
  ///   5. Add ±0.0001° random drift by hashing the timestamp
  ///   6. If haversine distance to target < 50 m → mark as arrived, advance
  ///      the target to the next stop in route order (wrapping around)
  ///   7. Update bus status to #ArrivingSoon when < 200 m, #OnTime otherwise
  ///   8. Write new location back to locations map
  ///
  /// Parameters:
  ///   buses     - mutable buses map
  ///   routes    - routes map (read-only)
  ///   locations - mutable location map
  ///   bus_id    - the bus to simulate
  ///   now       - current server timestamp (nanoseconds)
  ///
  /// Returns the updated LiveLocation or an error string
  public func simulateGpsUpdate(
    buses     : BusMap,
    routes    : RouteMap,
    locations : LocationMap,
    bus_id    : Common.Id,
    now       : Common.Timestamp,
  ) : Common.Result<Types.LiveLocation> {
    // 1. Retrieve the bus
    let busResult = getBus(buses, bus_id);
    switch (busResult) {
      case (#err(e)) { return #err(e) };
      case (#ok(bus)) {
        // 2. Bus must have a route assigned
        switch (bus.route_id) {
          case null {
            return #err("Bus " # bus_id # " has no route assigned — cannot simulate GPS")
          };
          case (?routeId) {
            // 3. Retrieve the route
            switch (routes.get(routeId)) {
              case null { return #err("Route not found: " # routeId) };
              case (?route) {
                let stops = route.stops;
                let numStops = stops.size();
                if (numStops == 0) {
                  return #err("Route " # routeId # " has no stops")
                };

                // 4. Get or initialise the bus's current location
                let (curLat, curLng, targetIdx) : (Float, Float, Nat) =
                  switch (locations.get(bus_id)) {
                    case null {
                      // No location yet — start at stop 0
                      let s = stops[0];
                      (s.lat, s.lng, 1 % numStops)
                    };
                    case (?loc) {
                      // Determine which stop index is closest to current pos
                      // as a proxy for "which stop we're heading to"
                      var minDist : Float = 999_999_999.0;
                      var nearestIdx : Nat = 0;
                      var idx : Nat = 0;
                      for (s in stops.vals()) {
                        let d = haversineDistance(
                          { lat = loc.lat; lng = loc.lng },
                          { lat = s.lat;  lng = s.lng  },
                        );
                        if (d < minDist) {
                          minDist   := d;
                          nearestIdx := idx;
                        };
                        idx += 1;
                      };
                      // Next stop after the nearest one (wrap around)
                      let nextIdx = (nearestIdx + 1) % numStops;
                      (loc.lat, loc.lng, nextIdx)
                    };
                  };

                let target = stops[targetIdx];

                // 5. Compute distance to target stop
                let distToTarget = haversineDistance(
                  { lat = curLat; lng = curLng },
                  { lat = target.lat; lng = target.lng },
                );

                // 6. Determine new position
                let (newLat, newLng) : (Float, Float) =
                  if (distToTarget < 50.0) {
                    // Arrived — snap to the stop position
                    (target.lat, target.lng)
                  } else {
                    // Interpolate 5% of the way toward target
                    let step : Float = 0.05;
                    let iLat = curLat + (target.lat - curLat) * step;
                    let iLng = curLng + (target.lng - curLng) * step;
                    // Add pseudo-random drift using timestamp modulo arithmetic
                    // Drift = ±0.0001° (≈ ±11 m) for realistic jitter
                    let drift : Float =
                      if (Int.rem(now, 2) == 0) { 0.0001 } else { -0.0001 };
                    (iLat + drift, iLng + drift)
                  };

                // 7. Compute distance to the (possibly new) target for status
                let distAfterMove = haversineDistance(
                  { lat = newLat; lng = newLng },
                  { lat = target.lat; lng = target.lng },
                );
                let newStatus : Types.BusStatus =
                  if (distAfterMove < 200.0) { #ArrivingSoon }
                  else { #OnTime };

                // Update bus status
                switch (updateBusStatus(buses, bus_id, newStatus)) {
                  case (_) {}; // best-effort, ignore error
                };

                // 8. Persist updated location
                let loc : Types.LiveLocation = {
                  bus_id     = bus_id;
                  lat        = newLat;
                  lng        = newLng;
                  altitude   = null;
                  accuracy   = ?10.0;  // simulated 10 m accuracy
                  timestamp  = now;
                  updated_at = now;
                };
                locations.add(bus_id, loc);
                #ok(loc)
              };
            }
          };
        }
      };
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Batch GPS simulation
  // ─────────────────────────────────────────────────────────────────────────

  /// Run simulateGpsUpdate for ALL buses that have a route assigned.
  /// Called periodically (e.g. every 3 seconds) from the API mixin.
  ///
  /// Parameters:
  ///   buses     - mutable buses map
  ///   routes    - routes map
  ///   locations - mutable location map
  ///   now       - current server timestamp
  ///
  /// Returns: count of buses successfully updated (Nat)
  public func simulateAllBusesGps(
    buses     : BusMap,
    routes    : RouteMap,
    locations : LocationMap,
    now       : Common.Timestamp,
  ) : Nat {
    // Collect IDs of buses with an assigned route BEFORE iterating.
    // This prevents mutating the map while iterating (simulateGpsUpdate
    // calls updateBusStatus, which calls buses.add — unsafe during forEach).
    var eligibleIds : [Common.Id] = [];
    buses.forEach(func(busId, bus) {
      switch (bus.route_id) {
        case null {};
        case (?_) {
          eligibleIds := eligibleIds.concat([busId]);
        };
      };
    });

    var count : Nat = 0;
    for (busId in eligibleIds.vals()) {
      switch (simulateGpsUpdate(buses, routes, locations, busId, now)) {
        case (#ok(_)) { count += 1 };
        case (#err(_)) {};
      };
    };
    count
  };

  // ─────────────────────────────────────────────────────────────────────────
  //  Sample data seeding (for college viva demo)
  // ─────────────────────────────────────────────────────────────────────────

  /// Seed all state maps with realistic sample data for demonstration.
  ///
  /// Creates:
  ///   - 2 routes (Route 101A: City Centre → Airport, Route 202B: Mall → University)
  ///   - 3 buses (KA-01-AB-1001, MH-12-CD-2002, DL-05-EF-3003)
  ///   - 2 drivers (Ramesh Kumar, Priya Sharma)
  ///   - bus stops for each route (4-5 stops per route)
  ///   - initial live locations for all buses
  ///
  /// Parameters:
  ///   buses, routes, drivers, locations, stops — all mutable state maps
  ///   now — server timestamp
  ///
  /// Note: Does NOT check for existing data — intended for fresh demo setups.
  public func seedSampleData(
    buses     : BusMap,
    routes    : RouteMap,
    drivers   : DriverMap,
    locations : LocationMap,
    stops     : StopMap,
    now       : Common.Timestamp,
  ) : () {
    // ── Route 1: City Centre → Airport (5 stops) ────────────────────────
    let routeStops1 : [Types.RouteStop] = [
      { id = "rs1"; name = "City Centre Bus Stand"; lat = 12.9716; lng = 77.5946; order = 0 },
      { id = "rs2"; name = "MG Road Junction";      lat = 12.9758; lng = 77.6068; order = 1 },
      { id = "rs3"; name = "Hebbal Flyover";         lat = 13.0358; lng = 77.5970; order = 2 },
      { id = "rs4"; name = "Yelahanka Gate";         lat = 13.1004; lng = 77.5963; order = 3 },
      { id = "rs5"; name = "Kempegowda Airport";    lat = 13.1979; lng = 77.7063; order = 4 },
    ];
    let route1 : Types.Route = {
      id           = "route1";
      route_number = "101A";
      destination  = "Kempegowda International Airport";
      stops        = routeStops1;
      created_at   = now;
    };
    routes.add("route1", route1);

    // ── Route 2: Mall → University (4 stops) ────────────────────────────
    let routeStops2 : [Types.RouteStop] = [
      { id = "rs6"; name = "Phoenix Mall Stop";     lat = 12.9987; lng = 77.6961; order = 0 },
      { id = "rs7"; name = "Whitefield Main Road";  lat = 12.9698; lng = 77.7499; order = 1 },
      { id = "rs8"; name = "ITPL Junction";         lat = 12.9873; lng = 77.7483; order = 2 },
      { id = "rs9"; name = "Christ University";     lat = 12.9363; lng = 77.6108; order = 3 },
    ];
    let route2 : Types.Route = {
      id           = "route2";
      route_number = "202B";
      destination  = "Christ University Campus";
      stops        = routeStops2;
      created_at   = now;
    };
    routes.add("route2", route2);

    // ── Buses ────────────────────────────────────────────────────────────
    let bus1 : Types.Bus = {
      id               = "bus1";
      license_plate    = "KA-01-AB-1001";
      capacity         = 52;
      model            = "Tata Starbus Ultra";
      manufacture_year = 2021;
      route_id         = ?"route1";
      status           = #OnTime;
      created_at       = now;
    };
    let bus2 : Types.Bus = {
      id               = "bus2";
      license_plate    = "MH-12-CD-2002";
      capacity         = 45;
      model            = "Ashok Leyland Viking";
      manufacture_year = 2019;
      route_id         = ?"route2";
      status           = #OnTime;
      created_at       = now;
    };
    let bus3 : Types.Bus = {
      id               = "bus3";
      license_plate    = "DL-05-EF-3003";
      capacity         = 60;
      model            = "Volvo B9R";
      manufacture_year = 2022;
      route_id         = null;   // Reserve/standby bus
      status           = #OffDuty;
      created_at       = now;
    };
    buses.add("bus1", bus1);
    buses.add("bus2", bus2);
    buses.add("bus3", bus3);

    // ── Drivers ──────────────────────────────────────────────────────────
    let driver1 : Types.Driver = {
      id              = "driver1";
      name            = "Ramesh Kumar";
      email           = "ramesh.kumar@buslocator.demo";
      phone           = "+91-9876543210";
      license_number  = "KA-0120180012345";
      assigned_bus_id = ?"bus1";
      identity        = Principal.anonymous();  // Placeholder for demo
      created_at      = now;
    };
    let driver2 : Types.Driver = {
      id              = "driver2";
      name            = "Priya Sharma";
      email           = "priya.sharma@buslocator.demo";
      phone           = "+91-8765432109";
      license_number  = "MH-0220190054321";
      assigned_bus_id = ?"bus2";
      identity        = Principal.anonymous();  // Placeholder for demo
      created_at      = now;
    };
    drivers.add("driver1", driver1);
    drivers.add("driver2", driver2);

    // ── BusStops (normalised, for ETA lookup) ────────────────────────────
    // Route 1 stops
    stops.add("stop1", { id = "stop1"; route_id = "route1"; name = "City Centre Bus Stand"; lat = 12.9716; lng = 77.5946; order_in_route = 0; created_at = now });
    stops.add("stop2", { id = "stop2"; route_id = "route1"; name = "MG Road Junction";      lat = 12.9758; lng = 77.6068; order_in_route = 1; created_at = now });
    stops.add("stop3", { id = "stop3"; route_id = "route1"; name = "Hebbal Flyover";         lat = 13.0358; lng = 77.5970; order_in_route = 2; created_at = now });
    stops.add("stop4", { id = "stop4"; route_id = "route1"; name = "Yelahanka Gate";         lat = 13.1004; lng = 77.5963; order_in_route = 3; created_at = now });
    stops.add("stop5", { id = "stop5"; route_id = "route1"; name = "Kempegowda Airport";    lat = 13.1979; lng = 77.7063; order_in_route = 4; created_at = now });
    // Route 2 stops
    stops.add("stop6", { id = "stop6"; route_id = "route2"; name = "Phoenix Mall Stop";     lat = 12.9987; lng = 77.6961; order_in_route = 0; created_at = now });
    stops.add("stop7", { id = "stop7"; route_id = "route2"; name = "Whitefield Main Road";  lat = 12.9698; lng = 77.7499; order_in_route = 1; created_at = now });
    stops.add("stop8", { id = "stop8"; route_id = "route2"; name = "ITPL Junction";         lat = 12.9873; lng = 77.7483; order_in_route = 2; created_at = now });
    stops.add("stop9", { id = "stop9"; route_id = "route2"; name = "Christ University";     lat = 12.9363; lng = 77.6108; order_in_route = 3; created_at = now });

    // ── Initial live locations (buses start at their first stop) ─────────
    locations.add("bus1", {
      bus_id = "bus1"; lat = 12.9716; lng = 77.5946;
      altitude = null; accuracy = ?15.0;
      timestamp = now; updated_at = now;
    });
    locations.add("bus2", {
      bus_id = "bus2"; lat = 12.9987; lng = 77.6961;
      altitude = null; accuracy = ?15.0;
      timestamp = now; updated_at = now;
    });
    // bus3 is off-duty, no initial location
  };
};
