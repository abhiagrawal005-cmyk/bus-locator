import { d as useQueryClient, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { c as createLucideIcon, d as useBackendActor, e as useQuery, f as BusStatus, a as Button, m as motion, B as Bus } from "./useAuth-DZo61qYe.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-BfrGN9SJ.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BhHUGK4U.js";
import { P as ProtectedRoute, L as Layout, a as Skeleton, M as MapPin, n as updateBusStatus, i as simulateGpsUpdates, f as fetchBuses, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { M as MapWrapper } from "./MapWrapper-C83bezVq.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { t as toastSuccess, a as toastError } from "./use-toast-CXWRkZMC.js";
import { C as Cpu } from "./cpu-C7tmAoy_.js";
import { N as Navigation } from "./navigation-Fkh2MlaV.js";
import { C as Clock } from "./clock-Bt_emuMF.js";
import { A as ArrowRight } from "./arrow-right-BWpYdT2C.js";
import "./index-DxbnFcJy.js";
import "./index-C_GINp_a.js";
import "./index-Dhh4roSX.js";
import "./refresh-cw-bus-I7nV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
];
const Gauge = createLucideIcon("gauge", __iconNode);
const STATUS_OPTIONS = [
  { value: BusStatus.OnTime, label: "On Time" },
  { value: BusStatus.Delayed, label: "Delayed" },
  { value: BusStatus.ArrivingSoon, label: "Arriving Soon" },
  { value: BusStatus.OffDuty, label: "Off Duty" }
];
function formatRelativeTime(ts) {
  const ms = Number(ts / 1000000n);
  const diff = Date.now() - ms;
  if (diff < 6e4) return "Just now";
  if (diff < 36e5) return `${Math.floor(diff / 6e4)} min ago`;
  return new Date(ms).toLocaleTimeString();
}
function DriverPanel() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [localBus, setLocalBus] = reactExports.useState(null);
  const [updatingStatus, setUpdatingStatus] = reactExports.useState(false);
  const [simulating, setSimulating] = reactExports.useState(false);
  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError
  } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled: !!actor && !actorFetching
  });
  const { data: liveLocations = [] } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor),
    enabled: !!actor && !actorFetching,
    /** Auto-refresh every 3 s so the map stays current */
    refetchInterval: 3e3
  });
  const activeBus = buses.find((b) => b.status !== BusStatus.OffDuty) ?? buses[0];
  const myBus = localBus ?? activeBus;
  const myLocation = myBus ? liveLocations.find((l) => l.bus_id === myBus.id) : void 0;
  const mapBuses = myBus ? [
    {
      id: myBus.id,
      license_plate: myBus.license_plate,
      model: myBus.model,
      location: myLocation
    }
  ] : [];
  const mapCenter = myLocation ? [myLocation.lat, myLocation.lng] : [28.6139, 77.209];
  const handleStatusChange = async (rawValue) => {
    var _a;
    if (!actor || !myBus) return;
    const newStatus = rawValue;
    setUpdatingStatus(true);
    setLocalBus({ ...myBus, status: newStatus });
    try {
      const updated = await updateBusStatus(actor, myBus.id, newStatus);
      setLocalBus(updated);
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      const label = ((_a = STATUS_OPTIONS.find((o) => o.value === newStatus)) == null ? void 0 : _a.label) ?? newStatus;
      toastSuccess("Status updated", `Bus is now "${label}"`);
    } catch (e) {
      setLocalBus(null);
      toastError("Failed to update status", String(e));
    } finally {
      setUpdatingStatus(false);
    }
  };
  const handleSimulate = async () => {
    if (!actor) return;
    setSimulating(true);
    try {
      const count = await simulateGpsUpdates(actor);
      queryClient.invalidateQueries({ queryKey: ["liveLocations"] });
      toastSuccess(
        "GPS simulation complete",
        `${count} location update${count !== 1n ? "s" : ""} applied`
      );
    } catch (e) {
      toastError("GPS simulation failed", String(e));
    } finally {
      setSimulating(false);
    }
  };
  const isLoading = busesLoading || !actor && actorFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Driver Panel", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mx-auto max-w-5xl space-y-6 p-4 lg:p-6",
      "data-ocid": "driver.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Driver Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-muted-foreground", children: "Manage your bus status and broadcast your position" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2 border-accent/40 text-accent hover:bg-accent/10 transition-smooth",
              onClick: handleSimulate,
              disabled: simulating || !actor,
              "data-ocid": "driver.simulate_gps_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: `h-4 w-4 ${simulating ? "animate-pulse" : ""}` }),
                simulating ? "Simulating…" : "Simulate GPS"
              ]
            }
          )
        ] }),
        busesError && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ErrorCard,
          {
            title: "Could not load bus data",
            message: busesError instanceof Error ? busesError.message : "Unknown error",
            "data-ocid": "driver.error_state"
          }
        ),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid gap-4 lg:grid-cols-[1fr_320px]",
            "data-ocid": "driver.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[420px] rounded-xl" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 rounded-xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-xl" })
              ] })
            ]
          }
        ),
        !isLoading && !busesError && myBus && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[1fr_320px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              className: "overflow-hidden rounded-xl border border-border bg-card shadow-sm",
              "data-ocid": "driver.map_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-sm font-semibold text-foreground", children: "Live Position" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[360px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MapWrapper,
                  {
                    buses: mapBuses,
                    center: mapCenter,
                    zoom: 14,
                    height: "100%"
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 12 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.08 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "card-elevated",
                    "data-ocid": "driver.bus_info_card",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pb-4 pt-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground truncate", children: myBus.license_plate }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: myBus.model })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide", children: "Status" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: myBus.status })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Capacity" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                          myBus.capacity.toString(),
                          " seats"
                        ] })
                      ] }),
                      myBus.route_id && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Route" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-foreground", children: [
                          myBus.route_id.slice(0, 8),
                          "…"
                        ] })
                      ] })
                    ] })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 12 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.13 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Card,
                  {
                    className: "card-elevated",
                    "data-ocid": "driver.status_selector_card",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 font-display text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Gauge, { className: "h-4 w-4 text-primary" }),
                        "Update Status"
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pb-4 space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Changes are instantly visible to passengers." }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: myBus.status,
                            onValueChange: handleStatusChange,
                            disabled: updatingStatus,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  "data-ocid": "driver.status_select",
                                  className: "w-full text-sm",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select status…" })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STATUS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectItem,
                                {
                                  value: opt.value,
                                  "data-ocid": `driver.status_option.${opt.value}`,
                                  children: opt.label
                                },
                                opt.value
                              )) })
                            ]
                          }
                        ),
                        updatingStatus && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs text-muted-foreground animate-pulse",
                            "data-ocid": "driver.status_update.loading_state",
                            children: "Saving…"
                          }
                        )
                      ] })
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 12 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.18 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "card-elevated",
                    "data-ocid": "driver.location_card",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pb-4 pt-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: "Current Location" })
                      ] }),
                      myLocation ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 p-2.5 font-mono text-xs space-y-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Latitude" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: myLocation.lat.toFixed(6) })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Longitude" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: myLocation.lng.toFixed(6) })
                          ] }),
                          myLocation.accuracy !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Accuracy" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                              "±",
                              myLocation.accuracy.toFixed(1),
                              " m"
                            ] })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3 flex-shrink-0" }),
                          "Updated:",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatRelativeTime(myLocation.updated_at) })
                        ] })
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-muted-foreground",
                          "data-ocid": "driver.location_card.empty_state",
                          children: "No location recorded yet"
                        }
                      )
                    ] })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full gap-2 transition-smooth", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/driver/location",
                "data-ocid": "driver.update_location_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-4 w-4" }),
                  "Update Location Manually",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-auto h-3.5 w-3.5" })
                ]
              }
            ) })
          ] })
        ] }),
        !isLoading && !busesError && !myBus && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "driver.no_bus.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center gap-4 py-16 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-8 w-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: "No Bus Assigned" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 max-w-xs text-sm text-muted-foreground", children: "Contact your administrator to get a bus assigned to your account." })
          ] })
        ] }) })
      ]
    }
  ) }) });
}
export {
  DriverPanel as default
};
