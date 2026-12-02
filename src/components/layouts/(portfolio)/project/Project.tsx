import { getTranslations } from "next-intl/server";

import { SectionContainer } from "@/components/ui/section-container";
import { SubtitleSection } from "@/components/ui/subtitle-section";
import { Reveal } from "@/utils/animation/reveal";

import { ProjectsList } from "./ProjectsList";

export const Project = async () => {
  const t = await getTranslations("Projects");

  return (
    <SectionContainer id="projects">
      <Reveal direction="top" className="flex justify-center lg:mb-12 mb-8">
        <SubtitleSection>{t("title")}</SubtitleSection>
      </Reveal>

      <ProjectsList projectList={t.raw("project")} />
    </SectionContainer>
  );
};
