"use client";

import { useEffect, useState } from "react";
import { Preloader } from "@/components/Preloader";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProofSection } from "@/components/sections/ProofSection";
import { ServicesRollSection } from "@/components/sections/ServicesRollSection";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { MonthlyPricingSection } from "@/components/sections/MonthlyPricingSection";
import { Ai3dPricingSection } from "@/components/sections/Ai3dPricingSection";
import { FaqFooterSection } from "@/components/sections/FaqFooterSection";
import type { ReelCategory } from "@/data/reels";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("01");
  const [catalogFilter, setCatalogFilter] = useState<ReelCategory | "All">(
    "All"
  );

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]")
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const num = entry.target.getAttribute("data-section");
            if (num) setActiveSection(num);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Preloader />
      <SiteHeader activeSection={activeSection} totalSections="09" />
      <main>
        <HeroSection />
        <ProofSection />
        <ServicesRollSection onSelectService={setCatalogFilter} />
        <CatalogSection
          activeFilter={catalogFilter}
          onFilterChange={setCatalogFilter}
        />
        <ProcessSection />
        <StatementSection />
        <MonthlyPricingSection />
        <Ai3dPricingSection />
        <FaqFooterSection />
      </main>
      <MobileBottomBar />
    </>
  );
}
