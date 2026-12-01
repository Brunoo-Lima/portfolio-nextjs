import { SubtitleSectionService } from "@/components/ui/subtitle-section";
import { Reveal } from "@/utils/Reveal";

import { DifferentialWrapper } from "./DifferentialWrapper";

export const DifferentialSection = () => {
  return (
    <section
      className="py-24 sm:overflow-hidden bg-on-primary"
      id="diferenciais"
    >
      <div className="lg:container mx-auto lg:px-12 md:px-10 px-8">
        <Reveal direction="top">
          <SubtitleSectionService>Diferenciais</SubtitleSectionService>
        </Reveal>

        <DifferentialWrapper />
      </div>
    </section>
  );
};
