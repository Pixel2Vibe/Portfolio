"use client";

import { useEffect, useRef, useState } from "react";
import { AGENT_COLORS, createBuildEngine } from "@/lib/buildIntro";

declare global {
  interface Window { __biReady?: boolean }
}

export function BuildIntro() {
  const layerRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof createBuildEngine> | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    window.__biReady = true;
    if (!layerRef.current) return;
    const e = createBuildEngine(layerRef.current);
    engine.current = e;

    // Status-bar "rebuild" button (and anything else) can trigger a replay.
    const replay = () => {
      setRunning(true);
      e.start().finally(() => setRunning(false));
    };
    window.addEventListener("build:replay", replay);
    return () => {
      window.removeEventListener("build:replay", replay);
      e.destroy();
      engine.current = null;
    };
  }, []);

  function build() {
    // Cursors launch from where the dots are, so the start screen hands off
    // into the build instead of cutting to it.
    const d = dotsRef.current?.getBoundingClientRect();
    setLeaving(true);
    setRunning(true);
    engine.current
      ?.start(d ? { x: d.left, y: d.top } : undefined)
      .finally(() => setRunning(false));
  }

  function skip() {
    engine.current?.skip();
    setRunning(false);
  }

  return (
    <>
      <div id="bi-start" className={leaving ? "bi-leaving" : ""} role="dialog" aria-label="Site intro">
        <div className="flex flex-col items-center gap-5 font-mono">
          <p className="text-[12px] text-muted">{AGENT_COLORS.length} subagents</p>
          <div ref={dotsRef} className="flex gap-2" aria-hidden>
            {AGENT_COLORS.map((c) => (
              <span key={c} className="h-[9px] w-[9px] rounded-full" style={{ background: c }} />
            ))}
          </div>
          <button
            type="button"
            onClick={build}
            className="bg-fg px-5 py-2.5 text-[12.5px] font-medium text-chrome transition-transform duration-200 hover:-translate-y-0.5"
          >
            Build now
          </button>
          <button
            type="button"
            onClick={skip}
            className="text-[11.5px] text-gutter underline-offset-4 hover:text-muted hover:underline"
          >
            Skip intro
          </button>
        </div>
      </div>

      <div ref={layerRef} id="bi-layer" aria-hidden />

      {running && (
        <button
          type="button"
          onClick={skip}
          className="fixed bottom-[40px] right-4 z-[10001] border border-line bg-chrome px-3 py-1.5 font-mono text-[11.5px] text-soft hover:text-fg"
        >
          Skip intro
        </button>
      )}
    </>
  );
}
