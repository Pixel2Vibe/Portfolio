import { Sidebar } from "@/components/Sidebar";
import { IndexNav } from "@/components/IndexNav";
import { CenterColumn } from "@/components/CenterColumn";
import { TopBar } from "@/components/TopBar";
import { StatusBar } from "@/components/StatusBar";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { SinceDivider } from "@/components/sections/SinceDivider";
import { CreativeCore } from "@/components/sections/CreativeCore";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

/**
 * IDE-frame layout: fixed top bar + bottom status bar, fixed left profile
 * sidebar and right index nav; only the center editor column scrolls.
 */
export default function Home() {
  return (
    <>
      <TopBar />
      <StatusBar />

      {/* Fixed left sidebar (desktop) */}
      <div className="fixed bottom-[28px] left-0 top-[34px] z-40 hidden w-[300px] md:block">
        <Sidebar />
      </div>

      {/* Fixed right index nav (large screens) */}
      <div className="fixed bottom-[28px] right-0 top-[34px] z-40 hidden w-[200px] lg:block">
        <IndexNav />
      </div>

      {/* Scrolling document */}
      <div className="pb-[28px] pt-[34px] md:ml-[300px] lg:mr-[200px]">
        {/* Mobile: sidebar becomes an in-flow block */}
        <div className="md:hidden">
          <Sidebar />
        </div>

        <CenterColumn>
          <main>
            <Hero />
            <FeaturedWork />
            <SinceDivider />
            <CreativeCore />
            <WhatIDo />
            <TechStack />
            <Testimonials />
            <Contact />
          </main>
        </CenterColumn>
      </div>
    </>
  );
}
