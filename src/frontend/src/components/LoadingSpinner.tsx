/**
 * components/LoadingSpinner.tsx
 * Reusable animated spinner component with optional label.
 */

import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-[3px]",
};

/**
 * LoadingSpinner — centered spinner used for async loading states.
 * Wraps in a flex container so it can be dropped anywhere.
 */
export function LoadingSpinner({
  label,
  size = "md",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
      data-ocid="loading_state"
    >
      <div
        className={cn(
          "animate-spin rounded-full border-border border-t-primary",
          SIZE_CLASSES[size],
        )}
        role="status"
        aria-label={label ?? "Loading…"}
      />
      {label && (
        <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
      )}
    </div>
  );
}
