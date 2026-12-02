import { ArrowUpRightIcon } from "lucide-react";

import { SubtitleSectionService } from "@/components/ui/subtitle-section";
import { servicesList } from "@/mocks/servicesList";
import { Reveal } from "@/utils/animation/reveal";
import { getWhatsAppUrl } from "@/utils/whatsapp";

import { ServiceCard } from "./ServiceCard";

export const ServicesSection = () => {
  return (
    <section className="py-24 bg-on-primary" id="servicos">
      <div className="mx-auto lg:container lg:px-12 md:px-10 px-8">
        <Reveal
          direction="top"
          delay={0.2}
          className="flex flex-wrap justify-between gap-4"
        >
          <SubtitleSectionService>
            Como posso ajudar seu negócio
          </SubtitleSectionService>

          <p className="max-w-60 text-sm text-muted leading-snug self-end">
            Soluções digitais pensadas para aproximar sua marca das pessoas.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)] gap-4 place-content-center mt-12 lg:mt-20">
          {servicesList.map((service, index) => (
            <Reveal key={service.id} direction="top" delay={0.3 + index * 0.1}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        <Reveal direction="top" delay={0.3 + servicesList.length * 0.1}>
          <a
            href={getWhatsAppUrl("project")}
            target="_blank"
            rel="noopener noreferrer"
            className="max-w-max mt-8 inline-flex items-center font-service gap-x-2 text-sm text-muted transition duration-300 hover:text-foreground"
          >
            Vamos conversar sobre seu projeto{" "}
            <ArrowUpRightIcon className="size-5" aria-hidden={true} />
          </a>
        </Reveal>
      </div>
    </section>
  );
};
