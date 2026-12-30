import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { LinkButton } from "@/components/ui/button/LinkButton";
import { SectionContainer } from "@/components/ui/section-container";
import { TitleAnimation } from "@/components/ui/title-animation";
import { MountIn } from "@/utils/animation/mount-in";
import { githubLink, linkedinLink } from "@/utils/links";

export const Hero = async () => {
  const t = await getTranslations("Hero");

  return (
    <SectionContainer>
      <div className="relative flex items-center md:justify-between justify-center">
        <div className="relative grid grid-cols-1 gap-2 items-center z-10">
          <TitleAnimation title={t("title")} />

          <p className="md:text-2xl text-xl max-w-2xl md:text-start text-center leading-tight mb-8 text-muted">
            {t("subtitle")}
          </p>

          <MountIn className="flex md:justify-start justify-center gap-6">
            <LinkButton title="LinkedIn" href={linkedinLink}>
              <LinkedinIcon />
            </LinkButton>

            <LinkButton title="Github" href={githubLink}>
              <GithubIcon />
            </LinkButton>
          </MountIn>
        </div>

        <Image
          src={"/assets/main.webp"}
          alt={t("imageAlt")}
          className="md:block hidden max-w-full lg:w-125 lg:h-125 max-h-fit "
          width={400}
          height={400}
          priority
        />
      </div>
    </SectionContainer>
  );
};
