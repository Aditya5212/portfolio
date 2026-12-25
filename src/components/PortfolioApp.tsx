"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ProjectDossierDrawer } from "@/components/dossier/ProjectDossierDrawer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { PipelineShowcase } from "@/components/sections/PipelineShowcase";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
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
      <Header onOpenPalette={() => setPaletteOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <SelectedWorkSection onOpenDossier={setSelectedProject} />
        <PipelineShowcase />
        <ExperienceSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectDossierDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
