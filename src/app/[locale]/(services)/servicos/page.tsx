import { Metadata } from "next";

import { DifferentialSection } from "@/components/layouts/(services)/differential/DifferentialSection";
import { FAQ } from "@/components/layouts/(services)/faq/FAQ";
import { HeroSection } from "@/components/layouts/(services)/HeroSection";
import { ProjectsSection } from "@/components/layouts/(services)/projects/ProjectsSection";
import { ServicesSection } from "@/components/layouts/(services)/servicesSection/ServicesSection";
import { WorkStages } from "@/components/layouts/(services)/workStages/WorkStages";

export const metadata: Metadata = {
  title: "Serviços | Bruno Lima",
  description:
    "Transformo ideias em experiências digitais. Sites profissionais, modernos e rápidos para empresas que desejam crescer na internet.",
  keywords: [
    "serviços digitais",
    "sites profissionais",
    "sites modernos",
    "sites rápidos",
    "desenvolvimento web",
    "experiências digitais",
    "crescimento na internet",
  ],
  authors: [
    { name: "Bruno Lima", url: "https://www.linkedin.com/in/brunolimaa-dev/" },
  ],
  alternates: {
    canonical: "/servicos",
  },
};

export default function ServicesPage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <DifferentialSection />
      <WorkStages />
      <FAQ />
    </>
  );
}
