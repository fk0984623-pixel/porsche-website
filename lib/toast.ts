export type ToastPayload = { message: string };

/**
 * Emit a global toast (consumed by <ToastHost />). Used by the Configure
 * buttons to signal the forthcoming configurator phase gracefully.
 */
export function showToast(message: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<ToastPayload>("lux:toast", { detail: { message } }));
}