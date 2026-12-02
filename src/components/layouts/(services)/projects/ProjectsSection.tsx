import { SectionContainer } from "@/components/ui/section-container";
import { SubtitleSectionService } from "@/components/ui/subtitle-section";
import { clientList } from "@/mocks/clientList";

import { ProjectCard } from "./ProjectCard";

export const ProjectsSection = () => {
  return (
    <SectionContainer id="projetos">
      <SubtitleSectionService>Projetos entregues</SubtitleSectionService>

      <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {clientList.map((client) => (
          <ProjectCard key={client.id} client={client} />
        ))}
      </div>
    </SectionContainer>
  );
};
