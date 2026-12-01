import Image from "next/image";

import { SectionContainer } from "@/components/ui/section-container";
import { SubtitleSectionService } from "@/components/ui/subtitle-section";
import { workStagesList } from "@/mocks/workStagesList";
import { Reveal } from "@/utils/Reveal";

import { Stage } from "./Stage";

export const WorkStages = () => {
  return (
    <SectionContainer id="processo">
      <Reveal direction="top">
        <SubtitleSectionService>Processo de trabalho</SubtitleSectionService>
      </Reveal>

      <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
        <div className="flex flex-col gap-y-8">
          {workStagesList.map((stage) => (
            <Reveal key={stage.id} direction="top" delay={0.3 + stage.id * 0.1}>
              <Stage stage={stage} />
            </Reveal>
          ))}
        </div>

        <Reveal
          direction="none"
          delay={0.5}
          className="relative isolate w-full"
        >
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -inset-10 -z-10
              bg-[radial-gradient(circle,#818cf8_1px,transparent_1px)]
              bg-size-[20px_20px]
              mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]
              opacity-20
            "
          />

          <Image
            src="/img/workflow.svg"
            alt="Processo de desenvolvimento"
            width={760}
            height={675}
            className="mx-auto h-auto w-full max-w-md"
          />
        </Reveal>
      </div>
    </SectionContainer>
  );
};
