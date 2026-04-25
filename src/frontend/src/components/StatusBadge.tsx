/**
 * components/StatusBadge.tsx
 * Displays a color-coded badge for bus operational status.
 * Used throughout admin dashboard, passenger view, and driver panel.
 */

import { cn } from "@/lib/utils";
import { BusStatus } from "../types";

interface StatusBadgeProps {
  status: BusStatus;
  className?: string;
}

/** Map status to label + color classes */
const STATUS_CONFIG: Record<
  BusStatus,
  { label: string; classes: string; dot: string }
> = {
  [BusStatus.OnTime]: {
    label: "On Time",
    classes: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    dot: "bg-emerald-500",
  },
  [BusStatus.Delayed]: {
    label: "Delayed",
    classes: "bg-amber-100 text-amber-700 border border-amber-200",
    dot: "bg-amber-500",
  },
  [BusStatus.ArrivingSoon]: {
    label: "Arriving Soon",
    classes: "bg-primary/10 text-primary border border-primary/20",
    dot: "bg-primary",
  },
  [BusStatus.OffDuty]: {
    label: "Off Duty",
    classes: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground",
  },
};

/**
 * StatusBadge — renders status pill with pulsing dot for active states.
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG[BusStatus.OffDuty];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.classes,
        className,
      )}
    >
      {/* Pulsing dot for active statuses */}
      <span className="relative flex h-1.5 w-1.5">
        {status !== BusStatus.OffDuty && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              config.dot,
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-1.5 w-1.5 rounded-full",
            config.dot,
          )}
        />
      </span>
      {config.label}
    </span>
  );
}
