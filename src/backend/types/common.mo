/// common.mo — Cross-cutting types shared across all Bus Locator domains.
/// These types are used by buses, routes, drivers, locations, and stops modules.
module {
  /// Unique identifier type — uses Text to allow UUID-style IDs
  public type Id = Text;

  /// Unix timestamp in nanoseconds (as returned by Time.now())
  public type Timestamp = Int;

  /// GPS coordinate pair for representing a position on Earth
  public type Coordinates = {
    lat : Float; // Latitude in decimal degrees
    lng : Float; // Longitude in decimal degrees
  };

  /// Standard Result type alias for error handling across all domains
  public type Result<T> = { #ok : T; #err : Text };
};
