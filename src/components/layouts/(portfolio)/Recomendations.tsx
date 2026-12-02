import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { SubtitleSection } from "@/components/ui/subtitle-section";
import { Reveal } from "@/utils/animation/reveal";

export const Recomendations = async () => {
  const t = await getTranslations("Recomendations");

  return (
    <section className="md:py-24 py-8 mt-8 bg-surface" id="recomendations">
      <Reveal direction="top" className="flex justify-center items-center">
        <SubtitleSection>{t("title")}</SubtitleSection>
      </Reveal>

      <div className="mx-auto flex flex-col items-center justify-center gap-6 mt-12 px-6">
        <Reveal direction="top" className="max-w-196.25">
          <Image
            src={"/img/recomendacao.webp"}
            alt="Recomendação CEO Mestres da Web"
            width={785}
            height={292}
            loading="lazy"
            className="object-contain rounded-md"
          />
        </Reveal>
      </div>
    </section>
  );
};
