import { r as reactExports, j as jsxRuntimeExports, s as shimExports, c as cn, d as useQueryClient, P as Principal } from "./index-DjnQsS75.js";
import { u as useCallbackRef, b as useLayoutEffect2 } from "./index-C_GINp_a.js";
import { r as Primitive, P as ProtectedRoute, L as Layout, a as Skeleton, U as Users, t as updateDriver, v as createDriver, w as deleteDriver, j as fetchDrivers, f as fetchBuses } from "./busService-3V0pOdMT.js";
import { c as createLucideIcon, d as useBackendActor, e as useQuery, U as UserRole, a as Button, m as motion, b as Badge } from "./useAuth-DZo61qYe.js";
import { C as Card, a as CardContent } from "./card-BfrGN9SJ.js";
import { P as Plus, a as Pencil, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogFooter } from "./dialog-B0OcZtPF.js";
import { I as Input } from "./input-Cglj2HCg.js";
import { L as Label } from "./label-w1xLZb-n.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BhHUGK4U.js";
import { T as Trash2, C as ConfirmModal } from "./ConfirmModal-DNXBAYfV.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { t as toastSuccess, a as toastError } from "./use-toast-CXWRkZMC.js";
import "./index-DxbnFcJy.js";
import "./index-Dhh4roSX.js";
import "./index-mW66ZKFh.js";
import "./refresh-cw-bus-I7nV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$1);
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
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a;
      const { scope, children, ...context } = props;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
function useIsHydrated() {
  return shimExports.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
function subscribe() {
  return () => {
  };
}
var AVATAR_NAME = "Avatar";
var [createAvatarContext] = createContextScope(AVATAR_NAME);
var [AvatarProvider, useAvatarContext] = createAvatarContext(AVATAR_NAME);
var Avatar$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, ...avatarProps } = props;
    const [imageLoadingStatus, setImageLoadingStatus] = reactExports.useState("idle");
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AvatarProvider,
      {
        scope: __scopeAvatar,
        imageLoadingStatus,
        onImageLoadingStatusChange: setImageLoadingStatus,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.span, { ...avatarProps, ref: forwardedRef })
      }
    );
  }
);
Avatar$1.displayName = AVATAR_NAME;
var IMAGE_NAME = "AvatarImage";
var AvatarImage = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, src, onLoadingStatusChange = () => {
    }, ...imageProps } = props;
    const context = useAvatarContext(IMAGE_NAME, __scopeAvatar);
    const imageLoadingStatus = useImageLoadingStatus(src, imageProps);
    const handleLoadingStatusChange = useCallbackRef((status) => {
      onLoadingStatusChange(status);
      context.onImageLoadingStatusChange(status);
    });
    useLayoutEffect2(() => {
      if (imageLoadingStatus !== "idle") {
        handleLoadingStatusChange(imageLoadingStatus);
      }
    }, [imageLoadingStatus, handleLoadingStatusChange]);
    return imageLoadingStatus === "loaded" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.img, { ...imageProps, ref: forwardedRef, src }) : null;
  }
);
AvatarImage.displayName = IMAGE_NAME;
var FALLBACK_NAME = "AvatarFallback";
var AvatarFallback$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, delayMs, ...fallbackProps } = props;
    const context = useAvatarContext(FALLBACK_NAME, __scopeAvatar);
    const [canRender, setCanRender] = reactExports.useState(delayMs === void 0);
    reactExports.useEffect(() => {
      if (delayMs !== void 0) {
        const timerId = window.setTimeout(() => setCanRender(true), delayMs);
        return () => window.clearTimeout(timerId);
      }
    }, [delayMs]);
    return canRender && context.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.span, { ...fallbackProps, ref: forwardedRef }) : null;
  }
);
AvatarFallback$1.displayName = FALLBACK_NAME;
function resolveLoadingStatus(image, src) {
  if (!image) {
    return "idle";
  }
  if (!src) {
    return "error";
  }
  if (image.src !== src) {
    image.src = src;
  }
  return image.complete && image.naturalWidth > 0 ? "loaded" : "loading";
}
function useImageLoadingStatus(src, { referrerPolicy, crossOrigin }) {
  const isHydrated = useIsHydrated();
  const imageRef = reactExports.useRef(null);
  const image = (() => {
    if (!isHydrated) return null;
    if (!imageRef.current) {
      imageRef.current = new window.Image();
    }
    return imageRef.current;
  })();
  const [loadingStatus, setLoadingStatus] = reactExports.useState(
    () => resolveLoadingStatus(image, src)
  );
  useLayoutEffect2(() => {
    setLoadingStatus(resolveLoadingStatus(image, src));
  }, [image, src]);
  useLayoutEffect2(() => {
    const updateStatus = (status) => () => {
      setLoadingStatus(status);
    };
    if (!image) return;
    const handleLoad = updateStatus("loaded");
    const handleError = updateStatus("error");
    image.addEventListener("load", handleLoad);
    image.addEventListener("error", handleError);
    if (referrerPolicy) {
      image.referrerPolicy = referrerPolicy;
    }
    if (typeof crossOrigin === "string") {
      image.crossOrigin = crossOrigin;
    }
    return () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
    };
  }, [image, crossOrigin, referrerPolicy]);
  return loadingStatus;
}
var Root = Avatar$1;
var Fallback = AvatarFallback$1;
function Avatar({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "avatar",
      className: cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      ),
      ...props
    }
  );
}
function AvatarFallback({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Fallback,
    {
      "data-slot": "avatar-fallback",
      className: cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      ),
      ...props
    }
  );
}
const DEFAULT_FORM = {
  name: "",
  email: "",
  phone: "",
  license_number: "",
  assigned_bus_id: "",
  identity_text: ""
};
function DriverFormDialog({
  open,
  onClose,
  existing,
  buses,
  onSave
}) {
  const uid = reactExports.useId();
  const [form, setForm] = reactExports.useState(
    () => existing ? {
      name: existing.name,
      email: existing.email,
      phone: existing.phone,
      license_number: existing.license_number,
      assigned_bus_id: existing.assigned_bus_id ?? "",
      identity_text: existing.identity.toString()
    } : DEFAULT_FORM
  );
  const [saving, setSaving] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const set = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: void 0 }));
  };
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.license_number.trim())
      next.license_number = "License number is required";
    if (!existing && !form.identity_text.trim())
      next.identity_text = "Principal ID is required";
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "driver_form.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: existing ? "Edit Driver" : "Add New Driver" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-name`, children: "Full Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `${uid}-name`,
              value: form.name,
              onChange: (e) => set("name", e.target.value),
              placeholder: "Rajesh Kumar",
              "aria-invalid": !!errors.name,
              "data-ocid": "driver_form.name_input"
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "driver_form.name_input.field_error",
              children: errors.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-lic`, children: "License No. *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `${uid}-lic`,
              value: form.license_number,
              onChange: (e) => set("license_number", e.target.value),
              placeholder: "WB-2012-1234567",
              "aria-invalid": !!errors.license_number,
              "data-ocid": "driver_form.license_input"
            }
          ),
          errors.license_number && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "driver_form.license_input.field_error",
              children: errors.license_number
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-email`, children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `${uid}-email`,
              type: "email",
              value: form.email,
              onChange: (e) => set("email", e.target.value),
              placeholder: "driver@example.com",
              "data-ocid": "driver_form.email_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-phone`, children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `${uid}-phone`,
              value: form.phone,
              onChange: (e) => set("phone", e.target.value),
              placeholder: "+91 9876543210",
              "data-ocid": "driver_form.phone_input"
            }
          )
        ] })
      ] }),
      !existing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-principal`, children: "Principal ID *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: `${uid}-principal`,
            value: form.identity_text,
            onChange: (e) => set("identity_text", e.target.value),
            placeholder: "Paste Internet Identity principal…",
            className: "font-mono text-xs",
            "aria-invalid": !!errors.identity_text,
            "data-ocid": "driver_form.identity_input"
          }
        ),
        errors.identity_text && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "driver_form.identity_input.field_error",
            children: errors.identity_text
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Assign Bus" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.assigned_bus_id || "none",
            onValueChange: (v) => set("assigned_bus_id", v === "none" ? "" : v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "driver_form.bus_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "No bus assigned" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "none", children: "No bus assigned" }),
                buses.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: b.id, children: [
                  b.license_plate,
                  " — ",
                  b.model
                ] }, b.id))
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
            "data-ocid": "driver_form.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: saving,
            "data-ocid": "driver_form.submit_button",
            children: saving ? "Saving…" : existing ? "Save changes" : "Add Driver"
          }
        )
      ] })
    ] })
  ] }) });
}
function AdminDrivers() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const enabled = !!actor && !actorFetching;
  const {
    data: drivers = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["drivers"],
    queryFn: () => fetchDrivers(actor),
    enabled
  });
  const { data: buses = [] } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled
  });
  const busMap = new Map(buses.map((b) => [b.id, b]));
  const handleSave = async (form) => {
    if (!actor) return;
    try {
      if (editTarget) {
        await updateDriver(actor, {
          id: editTarget.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          license_number: form.license_number,
          assigned_bus_id: form.assigned_bus_id || void 0
        });
        toastSuccess("Driver updated successfully");
      } else {
        await createDriver(actor, {
          name: form.name,
          email: form.email,
          phone: form.phone,
          license_number: form.license_number,
          identity: Principal.fromText(form.identity_text.trim())
        });
        toastSuccess("Driver added successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      setEditTarget(void 0);
    } catch (e) {
      toastError("Failed to save driver", String(e));
      throw e;
    }
  };
  const handleDelete = async () => {
    if (!actor || !deleteTarget) return;
    try {
      await deleteDriver(actor, deleteTarget.id);
      toastSuccess(`Driver "${deleteTarget.name}" removed`);
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
    } catch (e) {
      toastError("Failed to delete driver", String(e));
    } finally {
      setDeleteTarget(void 0);
    }
  };
  const openAdd = () => {
    setEditTarget(void 0);
    setFormOpen(true);
  };
  const openEdit = (driver) => {
    setEditTarget(driver);
    setFormOpen(true);
  };
  const initials = (name) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.admin, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Drivers", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 p-4 lg:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Driver Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-sm text-muted-foreground", children: [
            drivers.length,
            " driver",
            drivers.length !== 1 ? "s" : "",
            " ",
            "registered"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.add_driver_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Driver"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: ["d1", "d2", "d3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 rounded-xl" }, k)) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorCard, { message: "Failed to load drivers", onRetry: refetch }) : drivers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "admin.drivers.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center gap-4 py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-10 w-10 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No drivers yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Register your first driver" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.empty_add_driver_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Driver"
            ]
          }
        )
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: drivers.map((driver, idx) => {
        const assignedBus = driver.assigned_bus_id ? busMap.get(driver.assigned_bus_id) : void 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: idx * 0.05 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "card-elevated transition-smooth hover:border-primary/30",
                "data-ocid": `admin.drivers.item.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col gap-3 p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-10 w-10 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-sm font-semibold text-primary", children: initials(driver.name) }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate font-display text-sm font-semibold text-foreground", children: driver.name }),
                      assignedBus ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "secondary",
                          className: "mt-0.5 text-xs",
                          children: assignedBus.license_plate
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Unassigned" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-xs text-muted-foreground", children: [
                    driver.email && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3 w-3 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: driver.email })
                    ] }),
                    driver.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: driver.phone })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3 w-3 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: driver.license_number })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 border-t border-border pt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "ghost",
                        size: "sm",
                        className: "h-7 gap-1.5 text-xs",
                        onClick: () => openEdit(driver),
                        "data-ocid": `admin.drivers.edit_button.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" }),
                          "Edit"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "ghost",
                        size: "sm",
                        className: "h-7 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive",
                        onClick: () => setDeleteTarget(driver),
                        "data-ocid": `admin.drivers.delete_button.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
                          "Remove"
                        ]
                      }
                    )
                  ] })
                ] })
              }
            )
          },
          driver.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DriverFormDialog,
      {
        open: formOpen,
        onClose: () => {
          setFormOpen(false);
          setEditTarget(void 0);
        },
        existing: editTarget,
        buses,
        onSave: handleSave
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmModal,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(void 0),
        title: `Remove ${(deleteTarget == null ? void 0 : deleteTarget.name) ?? "driver"}?`,
        description: "This will permanently remove the driver record. Their bus assignment will also be cleared.",
        confirmLabel: "Remove",
        destructive: true,
        onConfirm: handleDelete
      }
    )
  ] }) });
}
export {
  AdminDrivers as default
};
