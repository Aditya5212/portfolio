"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ProjectDossierDrawer } from "@/components/dossier/ProjectDossierDrawer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { PipelineShowcase } from "@/components/sections/PipelineShowcase";
import { GroundedQASection } from "@/components/sections/GroundedQASection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ReferencesSection } from "@/components/sections/ReferencesSection";
import { EasterEggEngine } from "@/components/easter-eggs/EasterEggEngine";
import type { ProjectCaseStudy } from "@/types/portfolio";

export function PortfolioApp() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut for quick index navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.08em] focus:text-accent-ink"
      >
        Skip to content
      </a>

      <Header onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <SelectedWorkSection onOpenDossier={setSelectedProject} />
        <PipelineShowcase />
        <GroundedQASection onOpenDossier={setSelectedProject} />
        <ExperienceSection />
        <CapabilitiesSection />
        <ContactSection />
        <ReferencesSection />
      </main>

      <Footer />

      <ProjectDossierDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
      />

      <EasterEggEngine />
    </div>
  );
}
