/// main.mo — Composition root for the Bus Locator System.
/// Wires stable state containers and includes all mixins.
/// NO business logic lives here — only state declarations and mixin inclusion.
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Lib "lib/BusLocator";
import BusLocatorApi "mixins/bus-locator-api";

actor {
  // ── Authorization state (managed by the authorization extension) ──────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── Domain state containers ───────────────────────────────────────────────
  // All maps are keyed by Text (Id).  Enhanced orthogonal persistence keeps
  // these alive across upgrades without the `stable` keyword.

  // Import domain types so we can fully qualify Map value types
  let buses     : Lib.BusMap      = Map.empty();
  let routes    : Lib.RouteMap    = Map.empty();
  let drivers   : Lib.DriverMap   = Map.empty();
  let locations : Lib.LocationMap = Map.empty();
  let stops     : Lib.StopMap     = Map.empty();

  // ── API mixin ─────────────────────────────────────────────────────────────
  // Provides all public endpoints: bus CRUD, route CRUD, driver CRUD,
  // live location, ETA, nearest stop, seed data, GPS simulation.
  include BusLocatorApi(accessControlState, buses, routes, drivers, locations, stops);
};
