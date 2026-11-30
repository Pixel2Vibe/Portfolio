"use client";

import { useEffect, useRef } from "react";
import { createBuildEngine } from "@/lib/buildIntro";

declare global {
  interface Window { __biReady?: boolean }
}

export function BuildIntro() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.__biReady = true;
    if (!layerRef.current) return;
    const e = createBuildEngine(layerRef.current);

    // Auto-play the 10-cursor intro on every page load (no "Build now" screen).
    e.start();

    // Status-bar "rebuild" button (and anything else) can trigger a replay.
    const replay = () => e.start();
    window.addEventListener("build:replay", replay);
    return () => {
      window.removeEventListener("build:replay", replay);
      e.destroy();
    };
  }, []);

  return <div ref={layerRef} id="bi-layer" aria-hidden />;
}
