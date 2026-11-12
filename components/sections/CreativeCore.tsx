"use client";

import { profile, experience } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { WordsIn } from "@/components/motion/MaskReveal";
import { IconDownload } from "@/components/icons";

export function CreativeCore() {
  return (
    <section id="about" className="scroll-mt-24 pt-[120px]">
      <SectionLabel>About me section</SectionLabel>

      <h2 data-build="text" className="font-display text-4xl font-bold tracking-tight md:text-[44px] md:leading-[1.15]">
        <WordsIn
          text="Inside My Creative Core"
          wordClassName="text-fg"
          accentFrom={2}
          accentClassName="text-mint"
        />
      </h2>

      <div className="mt-9 grid grid-cols-1 gap-9 md:grid-cols-2">
        <Reveal direction="up" delay={0.05}>
          <p data-build="text" className="font-mono text-[13.5px] font-medium leading-[1.7] text-soft">
            I&apos;m a{" "}
            <span className="bg-butter px-1 text-chrome">UI/UX Designer</span>{" "}
            &amp; Framer developer based in {profile.location}, with a passion
            for crafting visually appealing and highly functional digital
            experiences.
          </p>
          <p data-build="text" className="mt-4 font-mono text-[13.5px] font-medium leading-[1.7] text-muted">
            With a strong eye for detail and a deep understanding of user
            behavior, I design intuitive interfaces that are both user-friendly
            and conversion-focused — from early wireframes to polished Framer
            builds.
          </p>

          <a
            data-build="text"
            href={profile.cvUrl}
            className="group mt-7 inline-flex items-center gap-2 border border-line bg-chrome px-4 py-2.5 font-mono text-[12.5px] text-soft transition-colors duration-200 hover:border-butter/40 hover:text-fg"
          >
            Download CV
            <span className="transition-transform duration-300 group-hover:translate-y-0.5">
              <IconDownload />
            </span>
          </a>
        </Reveal>

        <Reveal direction="up" delay={0.15}>
          <p data-build="text" className="font-mono text-[13.5px] font-medium leading-[1.7] text-soft">
            I love collaborating with clients, solving real design problems,
            and{" "}
            <span className="bg-butter px-1 text-chrome">
              turning complex ideas
            </span>{" "}
            into clean, engaging experiences that actually work.
          </p>
        </Reveal>
      </div>

      {/* Experience timeline */}
      <div className="mt-[100px]">
        <SectionLabel>In a previous life</SectionLabel>
        <RevealGroup className="border-t border-line">
          {experience.map((e) => (
            <RevealItem key={e.company}>
              <div data-build="text" className="group grid grid-cols-1 gap-1 border-b border-line py-6 transition-colors duration-200 hover:bg-chrome/60 sm:grid-cols-[170px_1fr_auto] sm:items-center sm:gap-4 sm:px-2">
                <span className="font-mono text-[12.5px] tabular-nums text-muted">
                  {e.range}
                </span>
                <span className="font-mono text-[13.5px] text-fg">{e.role}</span>
                <span className="font-mono text-[12.5px] text-muted transition-colors duration-200 group-hover:text-butter">
                  {e.company}
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
