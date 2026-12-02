import { getTranslations } from "next-intl/server";

import { SubtitleSection } from "@/components/ui/subtitle-section";
import { Reveal } from "@/utils/animation/reveal";

import { Companies } from "./Companies";

export const Experience = async () => {
  const t = await getTranslations("Experience");
  const companies = t.raw("companies");

  return (
    <section
      id="experience"
      className="md:py-28 py-20 lg:px-12 md:px-10 px-8 mx-auto bg-surface h-140 section__experience"
    >
      <div className="flex flex-col gap-y-14 max-w-300 mx-auto">
        <Reveal direction="top" className="flex justify-center items-center">
          <SubtitleSection>{t("title")}</SubtitleSection>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[200px_2fr] gap-4">
          <Companies companies={companies} />
        </div>
      </div>
    </section>
  );
};
