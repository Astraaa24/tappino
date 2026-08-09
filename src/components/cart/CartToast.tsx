"use client";

import { useEffect, useState } from "react";

interface ToastItem {
  id: number;
  name: string;
}

// Simple event bus — avoids prop-drilling or context changes
const listeners = new Set<(name: string) => void>();

export function emitCartToast(productName: string) {
  listeners.forEach((fn) => fn(productName));
}

export function CartToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    let counter = 0;
    const handler = (name: string) => {
      const id = ++counter;
      setToasts((prev) => [...prev, { id, name }]);
      // Auto-remove after 2.4s
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2400);
    };
    listeners.add(handler);
    return () => { listeners.delete(handler); };
  }, []);

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-1/2 z-[150] flex -translate-x-1/2 flex-col items-center gap-2"
      aria-live="polite"
      aria-label="Cart notifications"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="cart-toast-enter flex items-center gap-2.5 bg-espresso px-4 py-3 shadow-xl"
          role="status"
        >
          <span className="text-base" aria-hidden="true">☕</span>
          <span className="font-sans text-xs tracking-[0.15em] text-cream">
            <span className="text-beige/70">Added</span>{" "}
            <span className="font-medium">{toast.name}</span>{" "}
            <span className="text-beige/70">to order</span>
          </span>
          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-burgundy" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
