"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ToastPayload } from "@/lib/toast";

/**
 * Renders transient luxury toasts dispatched via showToast().
 */
export default function ToastHost() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let id = 0;
    const on = (e: Event) => {
      const { message } = (e as CustomEvent<ToastPayload>).detail;
      setToast({ id: ++id, message });
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 3400);
    };
    window.addEventListener("lux:toast", on);
    return () => {
      window.removeEventListener("lux:toast", on);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-8 left-1/2 z-[300] -translate-x-1/2 px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong flex items-center gap-3 rounded-full px-5 py-3 text-sm text-champagne shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-gold" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}