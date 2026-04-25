/**
 * pages/DriverLocation.tsx
 * GPS coordinate submission page for drivers.
 *
 * Features:
 *  - Form fields: latitude (required, -90…90), longitude (required, -180…180),
 *    altitude (optional), accuracy (optional, in metres)
 *  - "Use Current Location" button: calls navigator.geolocation.getCurrentPosition()
 *    and pre-fills lat/lng; shows toast if permission is denied
 *  - Inline validation on blur; all errors shown together on submit attempt
 *  - Submit calls updateLiveLocation(); shows success/error toast
 *  - "Last submitted" info shows previous live location timestamp
 *  - Map preview shows the most recently submitted coordinate
 *
 * @module DriverLocation
 */

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Clock,
  Crosshair,
  MapPin,
  Navigation,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { MapWrapper } from "../components/MapWrapper";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { toastError, toastSuccess, toastWarning } from "../hooks/use-toast";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  fetchBuses,
  fetchLiveLocations,
  updateLiveLocation,
} from "../services/busService";
import { BusStatus } from "../types";
import type { Bus, LiveLocation, UpdateLocationPayload } from "../types";

// ─── Form types ───────────────────────────────────────────────────────────────

/**
 * FormFields — raw string values from controlled inputs.
 * Parsed to numbers only on submit / validation.
 */
interface FormFields {
  lat: string;
  lng: string;
  altitude: string;
  accuracy: string;
}

/** Validation error messages keyed by field name */
type FormErrors = Partial<Record<keyof FormFields, string>>;

// ─── Validation helpers ───────────────────────────────────────────────────────

/**
 * validateField — validates a single form field.
 * Returns an error message, or undefined if valid.
 *
 * Rules:
 *  - lat: required, number, in range [-90, 90]
 *  - lng: required, number, in range [-180, 180]
 *  - altitude: optional, must be a number if provided
 *  - accuracy: optional, must be a non-negative number if provided
 *
 * @param name  - Field identifier
 * @param value - Raw string from the input
 */
function validateField(
  name: keyof FormFields,
  value: string,
): string | undefined {
  const trimmed = value.trim();

  if (name === "lat") {
    if (!trimmed) return "Latitude is required";
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    if (n < -90 || n > 90) return "Latitude must be between −90 and 90";
    return undefined;
  }

  if (name === "lng") {
    if (!trimmed) return "Longitude is required";
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    if (n < -180 || n > 180) return "Longitude must be between −180 and 180";
    return undefined;
  }

  if (name === "altitude" && trimmed !== "") {
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    return undefined;
  }

  if (name === "accuracy" && trimmed !== "") {
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    if (n < 0) return "Accuracy cannot be negative";
    return undefined;
  }

  return undefined;
}

/**
 * validateAll — runs validateField on all fields.
 * Returns an errors map; empty object means all fields are valid.
 */
function validateAll(fields: FormFields): FormErrors {
  const errors: FormErrors = {};
  for (const key of Object.keys(fields) as (keyof FormFields)[]) {
    const err = validateField(key, fields[key]);
    if (err) errors[key] = err;
  }
  return errors;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * formatTimestamp — converts a BigInt nanosecond timestamp to a locale string.
 * @param ts - Nanosecond timestamp as bigint
 */
function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleString();
}

// ─── Inline field error component ────────────────────────────────────────────

/** FieldError — renders an inline validation message with icon */
function FieldError({
  id,
  message,
  ocid,
}: {
  id: string;
  message: string;
  ocid: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      className="flex items-center gap-1 text-xs text-destructive"
      data-ocid={ocid}
    >
      <AlertCircle className="h-3 w-3 flex-shrink-0" aria-hidden />
      {message}
    </p>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

/**
 * DriverLocation — GPS coordinate submission page.
 *
 * On mount fetches the driver's assigned bus and last known location.
 * Validation runs on blur for each field; all errors shown on submit attempt.
 * Submits an UpdateLocationPayload to the canister via updateLiveLocation.
 */
export default function DriverLocation() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();

  // ── Form state ─────────────────────────────────────────────────────────────

  /** Controlled input values */
  const [fields, setFields] = useState<FormFields>({
    lat: "",
    lng: "",
    altitude: "",
    accuracy: "",
  });

  /** Per-field validation errors (shown after blur or on submit attempt) */
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * touched — tracks which fields the user has blurred.
   * A ref avoids causing re-renders on every keystroke.
   */
  const touchedRef = useRef<Partial<Record<keyof FormFields, boolean>>>({});

  // ── Async state ────────────────────────────────────────────────────────────

  /** Whether the form submission is in progress */
  const [submitting, setSubmitting] = useState(false);

  /** Whether the browser geolocation request is pending */
  const [fetchingGps, setFetchingGps] = useState(false);

  /** Last successfully submitted live location (shown in "last submitted" banner) */
  const [lastSubmitted, setLastSubmitted] = useState<LiveLocation | null>(null);

  /** Map preview: most recently submitted location */
  const [previewLocation, setPreviewLocation] = useState<LiveLocation | null>(
    null,
  );

  // ── Data queries ─────────────────────────────────────────────────────────

  /** All buses — we use the first one as the driver's assigned bus */
  const { data: buses = [], isLoading: busesLoading } = useQuery<Bus[]>({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled: !!actor && !actorFetching,
  });

  /** All live locations — used to seed the "last submitted" banner */
  const { data: allLocations = [], isLoading: locsLoading } = useQuery<
    LiveLocation[]
  >({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor!),
    enabled: !!actor && !actorFetching,
  });

  /** The assigned bus (first active, or first overall as fallback) */
  const assignedBus =
    buses.find((b) => b.status !== BusStatus.OffDuty) ?? buses[0];

  /** Seed "last submitted" from the fetched data on first load */
  useEffect(() => {
    if (assignedBus && allLocations.length > 0 && !lastSubmitted) {
      const loc = allLocations.find((l) => l.bus_id === assignedBus.id);
      if (loc) {
        setLastSubmitted(loc);
        setPreviewLocation(loc);
      }
    }
  }, [assignedBus, allLocations, lastSubmitted]);

  // ── Field change & blur handlers ──────────────────────────────────────────

  /**
   * handleChange — updates the field value.
   * Re-validates only if the field was already touched.
   */
  const handleChange = (name: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [name]: value }));
    if (touchedRef.current[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  /**
   * handleBlur — marks the field as touched and validates immediately.
   * This ensures errors only appear after the user has left the field.
   */
  const handleBlur = (name: keyof FormFields) => {
    touchedRef.current[name] = true;
    const err = validateField(name, fields[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // ── Geolocation ───────────────────────────────────────────────────────────

  /**
   * handleUseCurrentLocation — requests the browser Geolocation API.
   * Pre-fills lat/lng (and altitude/accuracy when available).
   * Shows a "GPS permission required" toast if the user denies access.
   */
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      toastError(
        "Geolocation not supported",
        "Your browser does not support GPS location.",
      );
      return;
    }

    setFetchingGps(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, altitude, accuracy } = position.coords;

        setFields((prev) => ({
          ...prev,
          lat: latitude.toFixed(6),
          lng: longitude.toFixed(6),
          // Only overwrite optional fields if the browser provides them
          altitude: altitude !== null ? altitude.toFixed(1) : prev.altitude,
          accuracy: accuracy !== null ? accuracy.toFixed(1) : prev.accuracy,
        }));

        // Mark required fields as touched so validation runs on next change
        touchedRef.current.lat = true;
        touchedRef.current.lng = true;
        // Clear errors since values are now valid (just acquired from GPS)
        setErrors((prev) => ({ ...prev, lat: undefined, lng: undefined }));

        toastSuccess(
          "GPS location acquired",
          `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
        );
        setFetchingGps(false);
      },
      (geoError) => {
        setFetchingGps(false);
        // error.code === 1 → PERMISSION_DENIED
        if (geoError.code === 1) {
          toastError(
            "GPS permission required",
            "Allow location access in your browser settings and try again.",
          );
        } else {
          toastError("Could not get GPS location", geoError.message);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10_000,
        maximumAge: 0,
      },
    );
  };

  // ── Submit ────────────────────────────────────────────────────────────────

  /**
   * handleSubmit — validates all fields then calls updateLiveLocation.
   * Displays a success toast with the new coordinates, or an error toast.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched so error messages appear
    touchedRef.current = {
      lat: true,
      lng: true,
      altitude: true,
      accuracy: true,
    };

    const allErrors = validateAll(fields);
    setErrors(allErrors);

    if (Object.keys(allErrors).length > 0) {
      toastWarning("Please fix the form errors before submitting");
      return;
    }

    if (!actor) {
      toastError("Not connected to backend");
      return;
    }

    if (!assignedBus) {
      toastError(
        "No bus assigned",
        "Contact an administrator to assign a bus to your account.",
      );
      return;
    }

    setSubmitting(true);

    try {
      const payload: UpdateLocationPayload = {
        bus_id: assignedBus.id,
        lat: Number.parseFloat(fields.lat),
        lng: Number.parseFloat(fields.lng),
        // Send undefined for empty optional fields (canister treats as null)
        altitude: fields.altitude.trim()
          ? Number.parseFloat(fields.altitude)
          : undefined,
        accuracy: fields.accuracy.trim()
          ? Number.parseFloat(fields.accuracy)
          : undefined,
        // Convert milliseconds → nanoseconds for IC timestamp
        timestamp: BigInt(Date.now()) * 1_000_000n,
      };

      const updated = await updateLiveLocation(actor, payload);
      setLastSubmitted(updated);
      setPreviewLocation(updated);

      // Invalidate cached locations so the passenger map and driver panel refresh
      queryClient.invalidateQueries({ queryKey: ["liveLocations"] });

      toastSuccess(
        "Location submitted",
        `${payload.lat.toFixed(5)}, ${payload.lng.toFixed(5)}`,
      );
    } catch (err) {
      toastError(
        "Failed to submit location",
        err instanceof Error ? err.message : String(err),
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Derived map data ──────────────────────────────────────────────────────

  /** Map bus array shaped for MapWrapper */
  const mapBuses =
    previewLocation && assignedBus
      ? [
          {
            id: assignedBus.id,
            license_plate: assignedBus.license_plate,
            model: assignedBus.model,
            location: previewLocation,
          },
        ]
      : [];

  const mapCenter: [number, number] = previewLocation
    ? [previewLocation.lat, previewLocation.lng]
    : [28.6139, 77.209];

  const isPageLoading =
    busesLoading || locsLoading || (!actor && actorFetching);

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <ProtectedRoute>
      <Layout title="Update Location">
        <div
          className="mx-auto max-w-4xl space-y-6 p-4 lg:p-6"
          data-ocid="driver_location.page"
        >
          {/* ── Page header ────────────────────────────────────────────── */}
          <div className="flex items-center gap-3">
            <Link to="/driver">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Back to driver panel"
                data-ocid="driver_location.back_button"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Update Location
              </h1>
              <p className="text-sm text-muted-foreground">
                Submit your current GPS coordinates to the system
              </p>
            </div>
          </div>

          {/* ── Last submitted banner ─────────────────────────────────── */}
          {isPageLoading ? (
            <Skeleton className="h-14 rounded-xl" />
          ) : lastSubmitted ? (
            <div
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-sm"
              data-ocid="driver_location.last_submitted_card"
            >
              <CheckCircle className="h-4 w-4 flex-shrink-0 text-emerald-500" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">
                  Last submitted
                </p>
                <p className="truncate font-mono text-sm font-semibold text-foreground">
                  {lastSubmitted.lat.toFixed(5)}, {lastSubmitted.lng.toFixed(5)}
                </p>
              </div>
              <div className="ml-auto flex flex-shrink-0 items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {formatTimestamp(lastSubmitted.updated_at)}
              </div>
            </div>
          ) : (
            <div
              className="flex items-center gap-3 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3"
              data-ocid="driver_location.no_previous.empty_state"
            >
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No previous location on record for this bus
              </p>
            </div>
          )}

          {/* ── Main grid: form + map preview ────────────────────────── */}
          <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
            {/* GPS form card */}
            <Card
              className="card-elevated h-fit"
              data-ocid="driver_location.form_card"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-base">
                  <Crosshair className="h-4 w-4 text-primary" />
                  GPS Coordinates
                </CardTitle>
                <CardDescription>
                  Enter your coordinates manually or use the GPS sensor.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                  data-ocid="driver_location.form"
                >
                  {/* Use Current Location button */}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full gap-2 border-dashed hover:border-primary/50 hover:bg-primary/5 transition-smooth"
                    onClick={handleUseCurrentLocation}
                    disabled={fetchingGps}
                    data-ocid="driver_location.use_gps_button"
                  >
                    <Crosshair
                      className={`h-4 w-4 ${
                        fetchingGps
                          ? "animate-spin text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                    {fetchingGps ? "Acquiring GPS…" : "Use Current Location"}
                  </Button>

                  {/* Divider */}
                  <div className="relative flex items-center">
                    <div className="flex-grow border-t border-border" />
                    <span className="mx-3 flex-shrink text-xs text-muted-foreground">
                      or enter manually
                    </span>
                    <div className="flex-grow border-t border-border" />
                  </div>

                  {/* Required: Latitude + Longitude */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Latitude */}
                    <div className="space-y-1.5">
                      <Label htmlFor="lat" className="text-xs font-medium">
                        Latitude{" "}
                        <span className="text-destructive" aria-hidden>
                          *
                        </span>
                      </Label>
                      <Input
                        id="lat"
                        type="number"
                        step="any"
                        inputMode="decimal"
                        placeholder="e.g. 28.6139"
                        value={fields.lat}
                        onChange={(e) => handleChange("lat", e.target.value)}
                        onBlur={() => handleBlur("lat")}
                        aria-describedby={errors.lat ? "lat-error" : undefined}
                        aria-invalid={!!errors.lat}
                        className={
                          errors.lat
                            ? "border-destructive focus-visible:ring-destructive"
                            : ""
                        }
                        data-ocid="driver_location.lat_input"
                      />
                      {errors.lat && (
                        <FieldError
                          id="lat-error"
                          message={errors.lat}
                          ocid="driver_location.lat_input.field_error"
                        />
                      )}
                    </div>

                    {/* Longitude */}
                    <div className="space-y-1.5">
                      <Label htmlFor="lng" className="text-xs font-medium">
                        Longitude{" "}
                        <span className="text-destructive" aria-hidden>
                          *
                        </span>
                      </Label>
                      <Input
                        id="lng"
                        type="number"
                        step="any"
                        inputMode="decimal"
                        placeholder="e.g. 77.2090"
                        value={fields.lng}
                        onChange={(e) => handleChange("lng", e.target.value)}
                        onBlur={() => handleBlur("lng")}
                        aria-describedby={errors.lng ? "lng-error" : undefined}
                        aria-invalid={!!errors.lng}
                        className={
                          errors.lng
                            ? "border-destructive focus-visible:ring-destructive"
                            : ""
                        }
                        data-ocid="driver_location.lng_input"
                      />
                      {errors.lng && (
                        <FieldError
                          id="lng-error"
                          message={errors.lng}
                          ocid="driver_location.lng_input.field_error"
                        />
                      )}
                    </div>
                  </div>

                  {/* Optional: Altitude + Accuracy */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Altitude */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="altitude"
                        className="text-xs font-medium text-muted-foreground"
                      >
                        Altitude (m){" "}
                        <span className="text-[10px] opacity-60">optional</span>
                      </Label>
                      <Input
                        id="altitude"
                        type="number"
                        step="any"
                        inputMode="decimal"
                        placeholder="e.g. 216"
                        value={fields.altitude}
                        onChange={(e) =>
                          handleChange("altitude", e.target.value)
                        }
                        onBlur={() => handleBlur("altitude")}
                        aria-describedby={
                          errors.altitude ? "altitude-error" : undefined
                        }
                        aria-invalid={!!errors.altitude}
                        className={
                          errors.altitude
                            ? "border-destructive focus-visible:ring-destructive"
                            : ""
                        }
                        data-ocid="driver_location.altitude_input"
                      />
                      {errors.altitude && (
                        <FieldError
                          id="altitude-error"
                          message={errors.altitude}
                          ocid="driver_location.altitude_input.field_error"
                        />
                      )}
                    </div>

                    {/* Accuracy */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="accuracy"
                        className="text-xs font-medium text-muted-foreground"
                      >
                        Accuracy (m){" "}
                        <span className="text-[10px] opacity-60">optional</span>
                      </Label>
                      <Input
                        id="accuracy"
                        type="number"
                        step="any"
                        inputMode="decimal"
                        min="0"
                        placeholder="e.g. 10"
                        value={fields.accuracy}
                        onChange={(e) =>
                          handleChange("accuracy", e.target.value)
                        }
                        onBlur={() => handleBlur("accuracy")}
                        aria-describedby={
                          errors.accuracy ? "accuracy-error" : undefined
                        }
                        aria-invalid={!!errors.accuracy}
                        className={
                          errors.accuracy
                            ? "border-destructive focus-visible:ring-destructive"
                            : ""
                        }
                        data-ocid="driver_location.accuracy_input"
                      />
                      {errors.accuracy && (
                        <FieldError
                          id="accuracy-error"
                          message={errors.accuracy}
                          ocid="driver_location.accuracy_input.field_error"
                        />
                      )}
                    </div>
                  </div>

                  {/* Submit button */}
                  <Button
                    type="submit"
                    className="w-full gap-2 transition-smooth"
                    disabled={submitting || !actor || !assignedBus}
                    data-ocid="driver_location.submit_button"
                  >
                    <Send
                      className={`h-4 w-4 ${submitting ? "animate-pulse" : ""}`}
                    />
                    {submitting ? "Submitting…" : "Submit Location"}
                  </Button>

                  {/* No bus assigned warning */}
                  {!isPageLoading && !assignedBus && (
                    <p
                      className="flex items-center gap-1.5 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive"
                      data-ocid="driver_location.no_bus.error_state"
                    >
                      <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                      No bus assigned — contact an administrator.
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>

            {/* Map preview card */}
            <Card
              className="card-elevated"
              data-ocid="driver_location.map_card"
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 font-display text-base">
                  <Navigation className="h-4 w-4 text-accent" />
                  Location Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="h-[360px] overflow-hidden rounded-lg">
                  <MapWrapper
                    buses={mapBuses}
                    center={mapCenter}
                    zoom={14}
                    height="100%"
                  />
                </div>

                {/* Coordinate summary beneath the map */}
                {previewLocation && (
                  <div className="rounded-lg bg-muted/40 p-3">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-muted-foreground">
                        Last sent coordinates
                      </span>
                      <span className="font-semibold text-foreground">
                        {previewLocation.lat.toFixed(6)},{" "}
                        {previewLocation.lng.toFixed(6)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
