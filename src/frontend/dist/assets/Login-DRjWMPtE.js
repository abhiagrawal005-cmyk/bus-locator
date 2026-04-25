import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DjnQsS75.js";
import { c as createLucideIcon, u as useAuth, U as UserRole, m as motion, B as Bus, a as Button, b as Badge } from "./useAuth-DZo61qYe.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function RoleOption({
  label,
  description,
  icon: Icon,
  selected,
  onSelect,
  colorClass,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: onSelect,
      "data-ocid": ocid,
      className: [
        "w-full rounded-lg border-2 p-4 text-left transition-smooth",
        selected ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
      ].join(" "),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex h-10 w-10 items-center justify-center rounded-lg ${colorClass}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: label }),
            selected && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/15 text-primary border-primary/20 text-xs", children: "Selected" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: description })
        ] })
      ] })
    }
  );
}
const ROLE_OPTIONS = [
  {
    role: UserRole.user,
    label: "Passenger",
    description: "Track live bus positions and view ETAs",
    icon: User,
    colorClass: "bg-primary/10 text-primary",
    ocid: "login.role_passenger"
  },
  {
    role: UserRole.admin,
    label: "Administrator",
    description: "Manage buses, routes, and drivers",
    icon: Shield,
    colorClass: "bg-destructive/10 text-destructive",
    ocid: "login.role_admin"
  },
  {
    role: "driver",
    label: "Driver",
    description: "Send live GPS updates for your assigned bus",
    icon: Truck,
    colorClass: "bg-accent/10 text-accent",
    ocid: "login.role_driver"
  }
];
function Login() {
  var _a;
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isRoleLoading,
    role,
    login,
    assignRole
  } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = reactExports.useState(UserRole.user);
  const [isAssigning, setIsAssigning] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isAuthenticated && !isRoleLoading && role !== UserRole.guest) {
      const dest = role === UserRole.admin ? "/admin" : "/passenger";
      navigate({ to: dest });
    }
  }, [isAuthenticated, isRoleLoading, role, navigate]);
  const handleRoleConfirm = async () => {
    setIsAssigning(true);
    try {
      const authRole = selectedRole === "driver" ? UserRole.user : selectedRole;
      await assignRole(authRole);
      const dest = selectedRole === "driver" ? "/driver" : selectedRole === UserRole.admin ? "/admin" : "/passenger";
      navigate({ to: dest });
    } finally {
      setIsAssigning(false);
    }
  };
  const showRoleSelector = isAuthenticated && !isRoleLoading && role === UserRole.guest;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex lg:w-1/2 flex-col bg-primary relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-20 -right-20 h-80 w-80 rounded-full bg-primary-foreground/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-10 -left-10 h-60 w-60 rounded-full bg-primary-foreground/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/3 right-10 h-40 w-40 rounded-full bg-accent/20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-1 flex-col items-center justify-center px-12 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0.8, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { duration: 0.5 },
            className: "mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-primary-foreground/10 shadow-lg backdrop-blur-sm",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-12 w-12 text-primary-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            initial: { y: 20, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: 0.15 },
            className: "font-display text-4xl font-bold text-primary-foreground",
            children: "Bus Locator"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { y: 20, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: 0.25 },
            className: "mt-3 text-lg text-primary-foreground/70 max-w-sm",
            children: "Real-time bus tracking for smarter city transit"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { y: 20, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: 0.35 },
            className: "mt-12 grid gap-4 w-full max-w-xs",
            children: [
              { icon: "📍", text: "Live GPS tracking" },
              { icon: "⏱️", text: "Estimated arrival times" },
              { icon: "🗺️", text: "Interactive map view" },
              { icon: "🚌", text: "Real-time bus status" }
            ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 text-primary-foreground/80",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: f.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: f.text })
                ]
              },
              f.text
            ))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col items-center justify-center px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex flex-col items-center lg:hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-8 w-8 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Bus Locator" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Live Tracking System" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { y: 20, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { delay: 0.1 },
          className: "w-full max-w-sm",
          children: !isAuthenticated ? (
            /* ── Step 1: Login ──────────────────────────────────────────── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-8 shadow-md", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Welcome back" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Sign in with Internet Identity to continue" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "mt-8 w-full gap-2 font-semibold",
                  size: "lg",
                  onClick: login,
                  disabled: isInitializing || isLoggingIn,
                  "data-ocid": "login.login_button",
                  children: isInitializing || isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                    isInitializing ? "Initializing…" : "Opening II…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4" }),
                    "Sign in with Internet Identity"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-center text-xs text-muted-foreground", children: "Secure, passwordless login via the Internet Computer" })
            ] })
          ) : showRoleSelector ? (
            /* ── Step 2: Role selector ──────────────────────────────────── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-8 shadow-md", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Choose your role" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Select how you'll use the Bus Locator system" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 space-y-3", children: ROLE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                RoleOption,
                {
                  ...opt,
                  selected: selectedRole === opt.role,
                  onSelect: () => setSelectedRole(opt.role)
                },
                String(opt.role)
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "mt-6 w-full font-semibold",
                  size: "lg",
                  onClick: handleRoleConfirm,
                  disabled: isAssigning,
                  "data-ocid": "login.confirm_role_button",
                  children: isAssigning ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                    "Setting up…"
                  ] }) : `Continue as ${((_a = ROLE_OPTIONS.find((o) => o.role === selectedRole)) == null ? void 0 : _a.label) ?? "Passenger"}`
                }
              )
            ] })
          ) : (
            /* ── Loading ────────────────────────────────────────────────── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Redirecting…" })
            ] })
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-8 text-xs text-muted-foreground", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ".",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname
            )}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "underline underline-offset-2 hover:text-foreground transition-colors",
            children: "Built with caffeine.ai"
          }
        )
      ] })
    ] })
  ] });
}
export {
  Login as default
};
