import { d as useQueryClient, r as reactExports, j as jsxRuntimeExports } from "./index-DjnQsS75.js";
import { d as useBackendActor, e as useQuery, U as UserRole, a as Button, B as Bus, m as motion, b as Badge, f as BusStatus } from "./useAuth-DZo61qYe.js";
import { C as Card, a as CardContent } from "./card-BfrGN9SJ.js";
import { P as Plus, a as Pencil, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogFooter } from "./dialog-B0OcZtPF.js";
import { I as Input } from "./input-Cglj2HCg.js";
import { L as Label } from "./label-w1xLZb-n.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BhHUGK4U.js";
import { P as ProtectedRoute, L as Layout, a as Skeleton, k as updateBus, l as assignBusToRoute, m as createBus, n as updateBusStatus, h as deleteBus, f as fetchBuses, b as fetchRoutes } from "./busService-3V0pOdMT.js";
import { T as Trash2, C as ConfirmModal } from "./ConfirmModal-DNXBAYfV.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { t as toastSuccess, a as toastError } from "./use-toast-CXWRkZMC.js";
import "./index-DxbnFcJy.js";
import "./index-C_GINp_a.js";
import "./index-Dhh4roSX.js";
import "./index-mW66ZKFh.js";
import "./refresh-cw-bus-I7nV.js";
const DEFAULT_FORM = {
  license_plate: "",
  model: "",
  capacity: "40",
  manufacture_year: "2020",
  status: BusStatus.OffDuty,
  route_id: ""
};
function BusFormDialog({
  open,
  onClose,
  existing,
  routes,
  onSave
}) {
  const [form, setForm] = reactExports.useState(
    () => existing ? {
      license_plate: existing.license_plate,
      model: existing.model,
      capacity: existing.capacity.toString(),
      manufacture_year: existing.manufacture_year.toString(),
      status: existing.status,
      route_id: existing.route_id ?? ""
    } : DEFAULT_FORM
  );
  const [saving, setSaving] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState(
    {}
  );
  const set = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: void 0 }));
  };
  const validate = () => {
    const next = {};
    if (!form.license_plate.trim())
      next.license_plate = "License plate is required";
    if (!form.model.trim()) next.model = "Model is required";
    if (!form.capacity || Number(form.capacity) < 1)
      next.capacity = "Enter a valid capacity";
    if (!form.manufacture_year || Number(form.manufacture_year) < 2e3)
      next.manufacture_year = "Enter a year ≥ 2000";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch {
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "bus_form.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: existing ? "Edit Bus" : "Add New Bus" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bf-plate", children: "License Plate *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "bf-plate",
              value: form.license_plate,
              onChange: (e) => set("license_plate", e.target.value),
              placeholder: "WB 01 AB 1234",
              "aria-invalid": !!errors.license_plate,
              "data-ocid": "bus_form.plate_input"
            }
          ),
          errors.license_plate && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "bus_form.plate_input.field_error",
              children: errors.license_plate
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bf-model", children: "Model *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "bf-model",
              value: form.model,
              onChange: (e) => set("model", e.target.value),
              placeholder: "Tata Starbus",
              "aria-invalid": !!errors.model,
              "data-ocid": "bus_form.model_input"
            }
          ),
          errors.model && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "bus_form.model_input.field_error",
              children: errors.model
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bf-cap", children: "Capacity *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "bf-cap",
              type: "number",
              min: 1,
              value: form.capacity,
              onChange: (e) => set("capacity", e.target.value),
              "aria-invalid": !!errors.capacity,
              "data-ocid": "bus_form.capacity_input"
            }
          ),
          errors.capacity && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "bus_form.capacity_input.field_error",
              children: errors.capacity
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bf-year", children: "Year *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "bf-year",
              type: "number",
              min: 2e3,
              max: (/* @__PURE__ */ new Date()).getFullYear() + 1,
              value: form.manufacture_year,
              onChange: (e) => set("manufacture_year", e.target.value),
              "aria-invalid": !!errors.manufacture_year,
              "data-ocid": "bus_form.year_input"
            }
          ),
          errors.manufacture_year && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "bus_form.year_input.field_error",
              children: errors.manufacture_year
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.status, onValueChange: (v) => set("status", v), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "bus_form.status_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(BusStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Assign Route" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.route_id || "none",
            onValueChange: (v) => set("route_id", v === "none" ? "" : v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "bus_form.route_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "No route assigned" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "none", children: "No route" }),
                routes.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: r.id, children: [
                  r.route_number,
                  " → ",
                  r.destination
                ] }, r.id))
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "bus_form.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: saving,
            "data-ocid": "bus_form.submit_button",
            children: saving ? "Saving…" : existing ? "Save changes" : "Add Bus"
          }
        )
      ] })
    ] })
  ] }) });
}
function AdminBuses() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const enabled = !!actor && !actorFetching;
  const {
    data: buses = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled
  });
  const { data: routes = [] } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor),
    enabled
  });
  const routeMap = new Map(routes.map((r) => [r.id, r]));
  const handleSave = async (form) => {
    if (!actor) return;
    try {
      if (editTarget) {
        await updateBus(actor, {
          id: editTarget.id,
          license_plate: form.license_plate,
          model: form.model,
          capacity: BigInt(form.capacity),
          manufacture_year: BigInt(form.manufacture_year),
          status: form.status,
          route_id: form.route_id || void 0
        });
        if (form.route_id !== (editTarget.route_id ?? "")) {
          await assignBusToRoute(actor, editTarget.id, form.route_id || null);
        }
        toastSuccess("Bus updated successfully");
      } else {
        const newBus = await createBus(actor, {
          license_plate: form.license_plate,
          model: form.model,
          capacity: BigInt(form.capacity),
          manufacture_year: BigInt(form.manufacture_year)
        });
        if (form.route_id) {
          await assignBusToRoute(actor, newBus.id, form.route_id);
        }
        if (form.status !== BusStatus.OffDuty) {
          await updateBusStatus(actor, newBus.id, form.status);
        }
        toastSuccess("Bus added successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      setEditTarget(void 0);
    } catch (e) {
      toastError("Failed to save bus", String(e));
      throw e;
    }
  };
  const handleDelete = async () => {
    if (!actor || !deleteTarget) return;
    try {
      await deleteBus(actor, deleteTarget.id);
      toastSuccess(`Bus "${deleteTarget.license_plate}" deleted`);
      queryClient.invalidateQueries({ queryKey: ["buses"] });
    } catch (e) {
      toastError("Failed to delete bus", String(e));
    } finally {
      setDeleteTarget(void 0);
    }
  };
  const openAdd = () => {
    setEditTarget(void 0);
    setFormOpen(true);
  };
  const openEdit = (bus) => {
    setEditTarget(bus);
    setFormOpen(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.admin, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Fleet Management", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 p-4 lg:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Fleet Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-sm text-muted-foreground", children: [
            buses.length,
            " bus",
            buses.length !== 1 ? "es" : "",
            " registered"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.add_bus_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Bus"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["b1", "b2", "b3", "b4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorCard, { message: "Failed to load buses", onRetry: refetch }) : buses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "admin.buses.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center gap-4 py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-10 w-10 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No buses yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Add your first bus to get started" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.empty_add_bus_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Bus"
            ]
          }
        )
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border bg-card shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-border bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium text-muted-foreground", children: "License Plate" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium text-muted-foreground", children: "Model" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell", children: "Capacity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell", children: "Year" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell", children: "Route" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-medium text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: buses.map((bus, idx) => {
          const route = bus.route_id ? routeMap.get(bus.route_id) : void 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.tr,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: idx * 0.04 },
              className: "transition-colors hover:bg-muted/20",
              "data-ocid": `admin.buses.row.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: bus.license_plate }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: bus.model }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden px-4 py-3 text-muted-foreground md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", children: [
                  bus.capacity.toString(),
                  " seats"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden px-4 py-3 tabular-nums text-muted-foreground md:table-cell", children: bus.manufacture_year.toString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden px-4 py-3 text-muted-foreground lg:table-cell", children: route ? `${route.route_number} → ${route.destination}` : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "—" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7 text-muted-foreground hover:text-foreground",
                      onClick: () => openEdit(bus),
                      "aria-label": `Edit bus ${bus.license_plate}`,
                      "data-ocid": `admin.buses.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onClick: () => setDeleteTarget(bus),
                      "aria-label": `Delete bus ${bus.license_plate}`,
                      "data-ocid": `admin.buses.delete_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] }) })
              ]
            },
            bus.id
          );
        }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BusFormDialog,
      {
        open: formOpen,
        onClose: () => {
          setFormOpen(false);
          setEditTarget(void 0);
        },
        existing: editTarget,
        routes,
        onSave: handleSave
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmModal,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(void 0),
        title: `Delete ${(deleteTarget == null ? void 0 : deleteTarget.license_plate) ?? "bus"}?`,
        description: "This will permanently remove the bus from the system. This cannot be undone.",
        confirmLabel: "Delete",
        destructive: true,
        onConfirm: handleDelete
      }
    )
  ] }) });
}
export {
  AdminBuses as default
};
