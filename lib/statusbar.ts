"use client";

// Tiny pub/sub channel so any component can push a message into the fixed
// bottom status bar — used for the browser-style URL preview on card hover.

const EVENT = "statusbar:message";

export function setStatusMessage(message: string | null) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
}

export function onStatusMessage(cb: (message: string | null) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<string | null>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
