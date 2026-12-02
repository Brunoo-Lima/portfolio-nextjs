import parse from "html-react-parser";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ButtonDownload } from "@/components/ui/button/ButtonDownload";
import { SectionContainer } from "@/components/ui/section-container";
import { Reveal } from "@/utils/animation/reveal";

export const About = async () => {
  const t = await getTranslations("About");

  return (
    <SectionContainer id="about">
      <Reveal
        direction="top"
        className="flex md:justify-around justify-start items-start md:flex-row flex-col flex-wrap sm:gap-6 gap-4 bg-surface border border-border rounded-md md:p-6 py-4 md:max-w-300 lg:h-95 mx-auto container__about"
      >
        <Reveal direction="top" delay={0.2} className="mx-auto -mt-16">
          <figure>
            <Image
              src="/assets/me.webp"
              alt="Minha foto"
              className="block sm:w-90 sm:h-113.25 rounded-lg "
              width={360}
              height={453}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              loading="lazy"
            />
          </figure>
        </Reveal>

        <div className="flex flex-1 flex-col justify-start leading-relaxed lg:items-start text-center">
          <Reveal direction="top" delay={0.2}>
            <span className="text-xl font-semibold mb-2 inline-block bg-linear-to-r from-primary-start to-primary-end text-transparent bg-clip-text">
              {t("who_are")}
            </span>
          </Reveal>
          <Reveal direction="top" delay={0.4}>
            <h3 className="text-3xl font-medium text-foreground mb-2 font-secondary">
              {t("title")}
            </h3>
          </Reveal>
          <Reveal direction="top" delay={0.6}>
            <h4 className="text-lg font-medium text-foreground mb-4">
              {t("subtitle")}
            </h4>
          </Reveal>

          <Reveal direction="top" delay={0.8}>
            <p className="text-base text-muted text-left leading-[1.6] mb-6 max-md:px-5">
              {parse(t("description"))}
            </p>
          </Reveal>

          <Reveal
            direction="none"
            delay={1}
            className="flex sm:flex-row flex-col lg:justify-start justify-center md:gap-4 gap-4 md:p-0 p-4"
          >
            <ButtonDownload
              href="/curriculo-dev.pdf"
              textTooltip="Abrir currículo"
              text={t("button_download_cv")}
            />
          </Reveal>
        </div>
      </Reveal>
    </SectionContainer>
  );
};
