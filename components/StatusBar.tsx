"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/lib/data";
import { onStatusMessage } from "@/lib/statusbar";

/**
 * Fixed VS Code-style bottom status bar. Shows the delivery note by default;
 * when a project card is hovered it swaps to a browser-style URL preview.
 */
export function StatusBar() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => onStatusMessage(setMessage), []);

  return (
    <footer data-build="text" className="fixed inset-x-0 bottom-0 z-50 flex h-[28px] items-center justify-between border-t border-line bg-chrome px-4 text-[11.5px] text-muted">
      <AnimatePresence mode="wait">
        <motion.span
          key={message ?? "default"}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={`truncate ${message ? "text-butter" : ""}`}
        >
          {message ?? profile.statusBarNote}
        </motion.span>
      </AnimatePresence>

      <span className="hidden shrink-0 items-center gap-3 text-gutter sm:flex">
        <span>UTF-8</span>
        <span>LF</span>
        <span className="text-muted">TSX</span>
        {/* Replays the build intro (components/BuildIntro.tsx listens) */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("build:replay"))}
          className="text-muted transition-colors duration-200 hover:text-butter"
          title="Watch the page build again"
        >
          ↻ rebuild
        </button>
      </span>
    </footer>
  );
}
