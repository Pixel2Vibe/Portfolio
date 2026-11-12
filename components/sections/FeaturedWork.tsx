"use client";

/* eslint-disable @next/next/no-img-element */
import { projects, type Project } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { IconArrow } from "@/components/icons";
import { setStatusMessage } from "@/lib/statusbar";

/**
 * Project card, matching the Figma layout: a bordered header strip with the
 * domain name + arrow chip, screenshot below. Micro-interactions from the
 * reference video:
 *  - screenshot: grayscale → color + slow zoom on hover (.shot in globals.css)
 *  - arrow rotates -45° to ↗ and tints butter-yellow
 *  - the fixed status bar previews the URL, browser-style
 */
function ProjectCard({ project }: { project: Project }) {
  return (
    <RevealItem>
      <a
        data-build="box"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className="group/card block border border-line bg-card transition-colors duration-300 hover:border-[#3d3d3d]"
        onMouseEnter={() => setStatusMessage(project.href)}
        onMouseLeave={() => setStatusMessage(null)}
        onFocus={() => setStatusMessage(project.href)}
        onBlur={() => setStatusMessage(null)}
      >
        {/* Header strip */}
        <div className="flex items-stretch justify-between border-b border-line">
          <span data-build="text" className="flex items-center px-4 py-3.5 font-mono text-[13px] font-medium text-fg">
            {project.domain}
          </span>
          <span data-build="box" className="grid w-[46px] place-items-center border-l border-line text-butter">
            <IconArrow className="h-[18px] w-[18px] transition-transform duration-300 ease-out group-hover/card:-rotate-45" />
          </span>
        </div>

        {/* Screenshot */}
        <div data-build="box" className="overflow-hidden">
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            className="shot block aspect-[425/265] w-full object-cover object-top"
          />
        </div>
      </a>
    </RevealItem>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-24 pt-[100px]">
      <div className="flex items-end justify-between">
        <SectionLabel>Featured work</SectionLabel>
        {/* grid / list view glyphs, as in the Figma header */}
        <div data-build="box" aria-hidden className="mb-6 flex items-center gap-2 text-gutter">
          <span className="grid grid-cols-2 gap-[2px]">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i} className="h-[5px] w-[5px] bg-soft" />
            ))}
          </span>
          <span className="grid grid-cols-3 gap-[2px] opacity-40">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="h-[3px] w-[3px] bg-soft" />
            ))}
          </span>
        </div>
      </div>

      <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2" stagger={0.1}>
        {projects.map((p) => (
          <ProjectCard key={p.domain} project={p} />
        ))}
      </RevealGroup>

      <Reveal direction="up" delay={0.1} className="mt-10 flex flex-col items-end gap-3">
        <p data-build="text" className="text-right font-mono text-[12px] leading-relaxed text-muted">
          Explore the full collection of my
          <br /> design and development work.
        </p>
        <a
          data-build="text"
          href="#work"
          className="group border border-line bg-fg px-4 py-2.5 font-mono text-[12.5px] font-medium text-chrome transition-transform duration-200 hover:-translate-y-0.5"
        >
          View all works
        </a>
      </Reveal>
    </section>
  );
}
