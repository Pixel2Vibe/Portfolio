import { profile } from "@/lib/data";
import {
  IconBriefcase,
  IconDownload,
  IconGlobe,
  IconMail,
  IconPhone,
  IconPin,
} from "./icons";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export function Sidebar() {
  const rows = [
    { icon: <IconBriefcase />, label: profile.experienceYears },
    { icon: <IconPin />, label: profile.location },
    { icon: <IconGlobe />, label: profile.language },
    { icon: <IconMail />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <IconPhone />, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  ];

  return (
    <aside className="flex h-full flex-col gap-6 border-b border-line bg-chrome p-6 md:border-b-0 md:border-r">
      {/* Identity */}
      <div className="flex items-center gap-3">
        <div data-build="box" className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-paper text-[13px] font-semibold text-butter ring-1 ring-line">
          {initials(profile.name)}
        </div>
        <div className="min-w-0">
          <p data-build="text" className="truncate font-mono text-[14px] font-semibold leading-tight text-fg">
            {profile.name}
          </p>
          <p data-build="text" className="text-[12px] text-muted">{profile.role}</p>
        </div>
      </div>

      <p data-build="text" className="text-[13px] leading-[1.65] text-soft">{profile.bio}</p>

      {/* Detail rows */}
      <ul className="flex flex-col gap-3.5 text-[12.5px]">
        {rows.map((r, i) => (
          <li data-build="text" key={i} className="flex items-center gap-2.5 text-muted">
            <span className="shrink-0 text-gutter">{r.icon}</span>
            {r.href ? (
              <a href={r.href} className="truncate transition-colors duration-200 hover:text-butter">
                {r.label}
              </a>
            ) : (
              <span className="truncate text-soft">{r.label}</span>
            )}
          </li>
        ))}
      </ul>

      {/* Download CV */}
      <a
        data-build="text"
        href={profile.cvUrl}
        className="group inline-flex w-fit items-center gap-2 border border-line bg-paper px-3.5 py-2 text-[12.5px] text-soft transition-colors duration-200 hover:border-butter/40 hover:text-fg"
      >
        Download CV
        <span className="transition-transform duration-300 group-hover:translate-y-0.5">
          <IconDownload />
        </span>
      </a>

      <div className="mt-auto flex flex-col gap-2.5 pt-2">
        <a
          data-build="text"
          href="#contact"
          className="border border-line bg-transparent px-4 py-2.5 text-center text-[12.5px] text-soft transition-colors duration-200 hover:border-fg/40 hover:text-fg"
        >
          Schedule a call
        </a>
        <a
          data-build="text"
          href="#contact"
          className="group relative overflow-hidden bg-fg px-4 py-2.5 text-center text-[12.5px] font-medium text-chrome transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="relative z-10">Work with me</span>
          {/* butter sweep on hover */}
          <span className="absolute inset-0 -translate-x-full bg-butter transition-transform duration-300 ease-out group-hover:translate-x-0" />
        </a>
      </div>
    </aside>
  );
}
