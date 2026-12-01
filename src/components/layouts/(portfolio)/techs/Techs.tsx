"use client";

import { CodeXmlIcon, ServerIcon, WrenchIcon } from "lucide-react";
import { useInView } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";

import { SectionContainer } from "@/components/ui/section-container";
import { SubtitleSection } from "@/components/ui/subtitle-section";
import { backendList, frontendList, toolsList } from "@/mocks/techList";
import { Reveal } from "@/utils/Reveal";

import { TechCategory } from "./TechCategory";

export const Techs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref as any, { once: true });
  const t = useTranslations("Techs");

  const categories = [
    { icon: CodeXmlIcon, label: "Front-end", items: frontendList },
    { icon: ServerIcon, label: "Back-end", items: backendList },
    { icon: WrenchIcon, label: "Ferramentas", items: toolsList },
  ];

  return (
    <SectionContainer id="techs">
      <Reveal direction="top" className="flex justify-center">
        <SubtitleSection>{t("title")}</SubtitleSection>
      </Reveal>

      <div className="flex flex-col md:flex-row gap-8 mt-24 relative">
        <Reveal
          direction="none"
          delay={0.5}
          className="sticky top-32 left-0 self-start lg:block hidden"
        >
          <Image
            src="/assets/dev.svg"
            alt="Tecnologias e ferramentas"
            width={600}
            height={600}
            loading="lazy"
            className="lg:block hidden lg:w-150 lg:h-150 w-100 h-100"
          />
        </Reveal>

        <div
          className="lg:w-1/2 w-full lg:mx-auto max-w-full pt-6 space-y-3"
          ref={ref}
        >
          {categories.map((cat) => (
            <TechCategory key={cat.label} {...cat} isInView={isInView} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
};
