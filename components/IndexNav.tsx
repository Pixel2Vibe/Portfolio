"use client";

import { nav } from "@/lib/data";
import { useScrollSpy } from "@/hooks/useScrollSpy";

/**
 * Fixed right-hand "Index" nav. The active entry gets a vertical bar on its
 * left edge and full-white text — mirroring the reference's scroll-spy.
 */
export function IndexNav() {
  const ids = nav.map((n) => n.id);
  const active = useScrollSpy(ids);

  return (
    <nav className="flex h-full flex-col gap-0.5 border-l border-line bg-chrome p-6">
      <p data-build="text" className="mb-4 text-[12px] font-medium text-gutter">Index</p>
      {nav.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            data-build="text"
            key={item.id}
            href={`#${item.id}`}
            className={`relative py-[7px] pl-4 text-[12.5px] transition-colors duration-200 ${
              isActive ? "text-fg" : "text-muted hover:text-soft"
            }`}
          >
            {/* vertical bar indicator */}
            <span
              className={`absolute left-0 top-1/2 w-[2px] -translate-y-1/2 bg-fg transition-all duration-300 ${
                isActive ? "h-[70%] opacity-100" : "h-0 opacity-0"
              }`}
            />
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
