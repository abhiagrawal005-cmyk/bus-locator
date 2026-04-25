/**
 * hooks/use-toast.ts
 * Simple toast context and hook using sonner under the hood.
 * Provides success/error/info/warning convenience methods.
 */

import { toast as sonnerToast } from "sonner";

/** Show a success toast with auto-dismiss */
export function toastSuccess(message: string, description?: string) {
  sonnerToast.success(message, {
    description,
    duration: 5000,
  });
}

/** Show an error toast */
export function toastError(message: string, description?: string) {
  sonnerToast.error(message, {
    description,
    duration: 5000,
  });
}

/** Show an info toast */
export function toastInfo(message: string, description?: string) {
  sonnerToast.info(message, {
    description,
    duration: 5000,
  });
}

/** Show a warning toast */
export function toastWarning(message: string, description?: string) {
  sonnerToast.warning(message, {
    description,
    duration: 5000,
  });
}

/** Re-export the raw sonner toast for custom usage */
export { sonnerToast as toast };
