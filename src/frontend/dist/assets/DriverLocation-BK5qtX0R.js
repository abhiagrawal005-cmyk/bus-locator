import { d as useQueryClient, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { c as createLucideIcon, d as useBackendActor, e as useQuery, f as BusStatus, a as Button } from "./useAuth-DZo61qYe.js";
import { C as Card, b as CardHeader, c as CardTitle, e as CardDescription, a as CardContent, d as CircleAlert } from "./card-BfrGN9SJ.js";
import { I as Input } from "./input-Cglj2HCg.js";
import { L as Label } from "./label-w1xLZb-n.js";
import { P as ProtectedRoute, L as Layout, a as Skeleton, M as MapPin, x as updateLiveLocation, f as fetchBuses, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { M as MapWrapper } from "./MapWrapper-C83bezVq.js";
import { a as toastError, t as toastSuccess, b as toastWarning } from "./use-toast-CXWRkZMC.js";
import { C as Clock } from "./clock-Bt_emuMF.js";
import { N as Navigation } from "./navigation-Fkh2MlaV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
];
const Crosshair = createLucideIcon("crosshair", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function validateField(name, value) {
  const trimmed = value.trim();
  if (name === "lat") {
    if (!trimmed) return "Latitude is required";
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    if (n < -90 || n > 90) return "Latitude must be between −90 and 90";
    return void 0;
  }
  if (name === "lng") {
    if (!trimmed) return "Longitude is required";
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    if (n < -180 || n > 180) return "Longitude must be between −180 and 180";
    return void 0;
  }
  if (name === "altitude" && trimmed !== "") {
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    return void 0;
  }
  if (name === "accuracy" && trimmed !== "") {
    const n = Number.parseFloat(trimmed);
    if (Number.isNaN(n)) return "Must be a valid number";
    if (n < 0) return "Accuracy cannot be negative";
    return void 0;
  }
  return void 0;
}
function validateAll(fields) {
  const errors = {};
  for (const key of Object.keys(fields)) {
    const err = validateField(key, fields[key]);
    if (err) errors[key] = err;
  }
  return errors;
}
function formatTimestamp(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleString();
}
function FieldError({
  id,
  message,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "p",
    {
      id,
      role: "alert",
      className: "flex items-center gap-1 text-xs text-destructive",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3 flex-shrink-0", "aria-hidden": true }),
        message
      ]
    }
  );
}
function DriverLocation() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [fields, setFields] = reactExports.useState({
    lat: "",
    lng: "",
    altitude: "",
    accuracy: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const touchedRef = reactExports.useRef({});
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [fetchingGps, setFetchingGps] = reactExports.useState(false);
  const [lastSubmitted, setLastSubmitted] = reactExports.useState(null);
  const [previewLocation, setPreviewLocation] = reactExports.useState(
    null
  );
  const { data: buses = [], isLoading: busesLoading } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled: !!actor && !actorFetching
  });
  const { data: allLocations = [], isLoading: locsLoading } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor),
    enabled: !!actor && !actorFetching
  });
  const assignedBus = buses.find((b) => b.status !== BusStatus.OffDuty) ?? buses[0];
  reactExports.useEffect(() => {
    if (assignedBus && allLocations.length > 0 && !lastSubmitted) {
      const loc = allLocations.find((l) => l.bus_id === assignedBus.id);
      if (loc) {
        setLastSubmitted(loc);
        setPreviewLocation(loc);
      }
    }
  }, [assignedBus, allLocations, lastSubmitted]);
  const handleChange = (name, value) => {
    setFields((prev) => ({ ...prev, [name]: value }));
    if (touchedRef.current[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };
  const handleBlur = (name) => {
    touchedRef.current[name] = true;
    const err = validateField(name, fields[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      toastError(
        "Geolocation not supported",
        "Your browser does not support GPS location."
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
          accuracy: accuracy !== null ? accuracy.toFixed(1) : prev.accuracy
        }));
        touchedRef.current.lat = true;
        touchedRef.current.lng = true;
        setErrors((prev) => ({ ...prev, lat: void 0, lng: void 0 }));
        toastSuccess(
          "GPS location acquired",
          `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
        );
        setFetchingGps(false);
      },
      (geoError) => {
        setFetchingGps(false);
        if (geoError.code === 1) {
          toastError(
            "GPS permission required",
            "Allow location access in your browser settings and try again."
          );
        } else {
          toastError("Could not get GPS location", geoError.message);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 1e4,
        maximumAge: 0
      }
    );
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    touchedRef.current = {
      lat: true,
      lng: true,
      altitude: true,
      accuracy: true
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
        "Contact an administrator to assign a bus to your account."
      );
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        bus_id: assignedBus.id,
        lat: Number.parseFloat(fields.lat),
        lng: Number.parseFloat(fields.lng),
        // Send undefined for empty optional fields (canister treats as null)
        altitude: fields.altitude.trim() ? Number.parseFloat(fields.altitude) : void 0,
        accuracy: fields.accuracy.trim() ? Number.parseFloat(fields.accuracy) : void 0,
        // Convert milliseconds → nanoseconds for IC timestamp
        timestamp: BigInt(Date.now()) * 1000000n
      };
      const updated = await updateLiveLocation(actor, payload);
      setLastSubmitted(updated);
      setPreviewLocation(updated);
      queryClient.invalidateQueries({ queryKey: ["liveLocations"] });
      toastSuccess(
        "Location submitted",
        `${payload.lat.toFixed(5)}, ${payload.lng.toFixed(5)}`
      );
    } catch (err) {
      toastError(
        "Failed to submit location",
        err instanceof Error ? err.message : String(err)
      );
    } finally {
      setSubmitting(false);
    }
  };
  const mapBuses = previewLocation && assignedBus ? [
    {
      id: assignedBus.id,
      license_plate: assignedBus.license_plate,
      model: assignedBus.model,
      location: previewLocation
    }
  ] : [];
  const mapCenter = previewLocation ? [previewLocation.lat, previewLocation.lng] : [28.6139, 77.209];
  const isPageLoading = busesLoading || locsLoading || !actor && actorFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Update Location", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mx-auto max-w-4xl space-y-6 p-4 lg:p-6",
      "data-ocid": "driver_location.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/driver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              "aria-label": "Back to driver panel",
              "data-ocid": "driver_location.back_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Update Location" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Submit your current GPS coordinates to the system" })
          ] })
        ] }),
        isPageLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-xl" }) : lastSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-sm",
            "data-ocid": "driver_location.last_submitted_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 flex-shrink-0 text-emerald-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground", children: "Last submitted" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "truncate font-mono text-sm font-semibold text-foreground", children: [
                  lastSubmitted.lat.toFixed(5),
                  ", ",
                  lastSubmitted.lng.toFixed(5)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex flex-shrink-0 items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                formatTimestamp(lastSubmitted.updated_at)
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3",
            "data-ocid": "driver_location.no_previous.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No previous location on record for this bus" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[380px_1fr]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "card-elevated h-fit",
              "data-ocid": "driver_location.form_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 font-display text-base", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Crosshair, { className: "h-4 w-4 text-primary" }),
                    "GPS Coordinates"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Enter your coordinates manually or use the GPS sensor." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "form",
                  {
                    onSubmit: handleSubmit,
                    noValidate: true,
                    className: "space-y-5",
                    "data-ocid": "driver_location.form",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          className: "w-full gap-2 border-dashed hover:border-primary/50 hover:bg-primary/5 transition-smooth",
                          onClick: handleUseCurrentLocation,
                          disabled: fetchingGps,
                          "data-ocid": "driver_location.use_gps_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Crosshair,
                              {
                                className: `h-4 w-4 ${fetchingGps ? "animate-spin text-primary" : "text-muted-foreground"}`
                              }
                            ),
                            fetchingGps ? "Acquiring GPS…" : "Use Current Location"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-grow border-t border-border" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-3 flex-shrink text-xs text-muted-foreground", children: "or enter manually" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-grow border-t border-border" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "lat", className: "text-xs font-medium", children: [
                            "Latitude",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-hidden": true, children: "*" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "lat",
                              type: "number",
                              step: "any",
                              inputMode: "decimal",
                              placeholder: "e.g. 28.6139",
                              value: fields.lat,
                              onChange: (e) => handleChange("lat", e.target.value),
                              onBlur: () => handleBlur("lat"),
                              "aria-describedby": errors.lat ? "lat-error" : void 0,
                              "aria-invalid": !!errors.lat,
                              className: errors.lat ? "border-destructive focus-visible:ring-destructive" : "",
                              "data-ocid": "driver_location.lat_input"
                            }
                          ),
                          errors.lat && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            FieldError,
                            {
                              id: "lat-error",
                              message: errors.lat,
                              ocid: "driver_location.lat_input.field_error"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "lng", className: "text-xs font-medium", children: [
                            "Longitude",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-hidden": true, children: "*" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "lng",
                              type: "number",
                              step: "any",
                              inputMode: "decimal",
                              placeholder: "e.g. 77.2090",
                              value: fields.lng,
                              onChange: (e) => handleChange("lng", e.target.value),
                              onBlur: () => handleBlur("lng"),
                              "aria-describedby": errors.lng ? "lng-error" : void 0,
                              "aria-invalid": !!errors.lng,
                              className: errors.lng ? "border-destructive focus-visible:ring-destructive" : "",
                              "data-ocid": "driver_location.lng_input"
                            }
                          ),
                          errors.lng && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            FieldError,
                            {
                              id: "lng-error",
                              message: errors.lng,
                              ocid: "driver_location.lng_input.field_error"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Label,
                            {
                              htmlFor: "altitude",
                              className: "text-xs font-medium text-muted-foreground",
                              children: [
                                "Altitude (m)",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-60", children: "optional" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "altitude",
                              type: "number",
                              step: "any",
                              inputMode: "decimal",
                              placeholder: "e.g. 216",
                              value: fields.altitude,
                              onChange: (e) => handleChange("altitude", e.target.value),
                              onBlur: () => handleBlur("altitude"),
                              "aria-describedby": errors.altitude ? "altitude-error" : void 0,
                              "aria-invalid": !!errors.altitude,
                              className: errors.altitude ? "border-destructive focus-visible:ring-destructive" : "",
                              "data-ocid": "driver_location.altitude_input"
                            }
                          ),
                          errors.altitude && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            FieldError,
                            {
                              id: "altitude-error",
                              message: errors.altitude,
                              ocid: "driver_location.altitude_input.field_error"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Label,
                            {
                              htmlFor: "accuracy",
                              className: "text-xs font-medium text-muted-foreground",
                              children: [
                                "Accuracy (m)",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-60", children: "optional" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "accuracy",
                              type: "number",
                              step: "any",
                              inputMode: "decimal",
                              min: "0",
                              placeholder: "e.g. 10",
                              value: fields.accuracy,
                              onChange: (e) => handleChange("accuracy", e.target.value),
                              onBlur: () => handleBlur("accuracy"),
                              "aria-describedby": errors.accuracy ? "accuracy-error" : void 0,
                              "aria-invalid": !!errors.accuracy,
                              className: errors.accuracy ? "border-destructive focus-visible:ring-destructive" : "",
                              "data-ocid": "driver_location.accuracy_input"
                            }
                          ),
                          errors.accuracy && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            FieldError,
                            {
                              id: "accuracy-error",
                              message: errors.accuracy,
                              ocid: "driver_location.accuracy_input.field_error"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "submit",
                          className: "w-full gap-2 transition-smooth",
                          disabled: submitting || !actor || !assignedBus,
                          "data-ocid": "driver_location.submit_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Send,
                              {
                                className: `h-4 w-4 ${submitting ? "animate-pulse" : ""}`
                              }
                            ),
                            submitting ? "Submitting…" : "Submit Location"
                          ]
                        }
                      ),
                      !isPageLoading && !assignedBus && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "flex items-center gap-1.5 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive",
                          "data-ocid": "driver_location.no_bus.error_state",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5 flex-shrink-0" }),
                            "No bus assigned — contact an administrator."
                          ]
                        }
                      )
                    ]
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "card-elevated",
              "data-ocid": "driver_location.map_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 font-display text-base", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-4 w-4 text-accent" }),
                  "Location Preview"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[360px] overflow-hidden rounded-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MapWrapper,
                    {
                      buses: mapBuses,
                      center: mapCenter,
                      zoom: 14,
                      height: "100%"
                    }
                  ) }),
                  previewLocation && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-muted/40 p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between font-mono text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Last sent coordinates" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      previewLocation.lat.toFixed(6),
                      ",",
                      " ",
                      previewLocation.lng.toFixed(6)
                    ] })
                  ] }) })
                ] })
              ]
            }
          )
        ] })
      ]
    }
  ) }) });
}
export {
  DriverLocation as default
};
