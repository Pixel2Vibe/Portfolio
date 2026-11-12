"use client";

import { profile, topNav } from "@/lib/data";
import { useClock } from "@/hooks/useClock";
import { useScrollSpy } from "@/hooks/useScrollSpy";

/**
 * Fixed editor-style top bar: greeting, file tabs (active tab follows scroll),
 * status dot, location and live clock.
 */
export function TopBar() {
  const time = useClock("Asia/Kolkata");
  const active = useScrollSpy(
    topNav.map((t) => t.id),
    "-20% 0px -60% 0px"
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[34px] items-stretch justify-between border-b border-line bg-chrome text-[12px] text-muted">
      <span data-build="text" className="hidden items-center border-r border-line px-4 text-soft sm:flex">
        {profile.greeting}
      </span>

      {/* File tabs */}
      <nav className="flex items-stretch overflow-x-auto">
        {topNav.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              data-build="text"
              key={item.id}
              href={`#${item.id}`}
              className={`relative flex items-center border-r border-line px-4 transition-colors duration-200 ${
                isActive
                  ? "bg-paper text-fg"
                  : "text-muted hover:bg-paper/50 hover:text-soft"
              }`}
            >
              {item.label}
              {/* active tab underline, slides in */}
              <span
                className={`absolute inset-x-0 top-0 h-px bg-butter transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          );
        })}
      </nav>

      <div data-build="text" className="ml-auto hidden items-center gap-3 pr-4 sm:flex">
        <span className="hidden items-center gap-1.5 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulseDot" />
          <span className="text-mint">{profile.status}</span>
        </span>
        <span className="hidden text-line lg:inline">·</span>
        <span className="hidden lg:inline">{profile.location}</span>
        <span className="hidden text-line md:inline">·</span>
        <span className="hidden whitespace-nowrap tabular-nums text-soft md:inline">
          My time: {time ?? "--:--"}
        </span>
      </div>
    </header>
  );
}
