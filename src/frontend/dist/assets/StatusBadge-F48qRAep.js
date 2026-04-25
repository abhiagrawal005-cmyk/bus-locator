import { j as jsxRuntimeExports, c as cn } from "./index-DjnQsS75.js";
import { f as BusStatus } from "./useAuth-DZo61qYe.js";
const STATUS_CONFIG = {
  [BusStatus.OnTime]: {
    label: "On Time",
    classes: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    dot: "bg-emerald-500"
  },
  [BusStatus.Delayed]: {
    label: "Delayed",
    classes: "bg-amber-100 text-amber-700 border border-amber-200",
    dot: "bg-amber-500"
  },
  [BusStatus.ArrivingSoon]: {
    label: "Arriving Soon",
    classes: "bg-primary/10 text-primary border border-primary/20",
    dot: "bg-primary"
  },
  [BusStatus.OffDuty]: {
    label: "Off Duty",
    classes: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground"
  }
};
function StatusBadge({ status, className }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG[BusStatus.OffDuty];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.classes,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-1.5 w-1.5", children: [
          status !== BusStatus.OffDuty && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
                config.dot
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "relative inline-flex h-1.5 w-1.5 rounded-full",
                config.dot
              )
            }
          )
        ] }),
        config.label
      ]
    }
  );
}
export {
  StatusBadge as S
};
