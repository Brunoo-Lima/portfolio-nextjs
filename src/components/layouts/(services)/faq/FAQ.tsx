import { SubtitleSectionService } from "@/components/ui/subtitle-section";
import { faqs } from "@/mocks/faqs";
import { Reveal } from "@/utils/animation/reveal";

import { ContactCTA } from "./ContactCTA";

export const FAQ = () => {
  return (
    <section
      className="py-20 mb-48 sm:overflow-hidden bg-card static z-10"
      id="duvidas"
    >
      <div className="lg:container mx-auto lg:px-12 md:px-10 px-8 md:mb-40 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 justify-between">
          <Reveal direction="top" delay={0.2}>
            <SubtitleSectionService>Dúvidas</SubtitleSectionService>
          </Reveal>

          <div className="w-full">
            {faqs.map((faq) => (
              <Reveal key={faq.id} direction="top" delay={0.3 + faq.id * 0.1}>
                <details
                  key={faq.id}
                  className="group/faq border-b border-border first:border-t"
                >
                  <summary className="flex min-h-19 cursor-pointer list-none items-center justify-between gap-5 text-base font-medium marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-foreground/15 text-lg font-light text-primary-hover transition group-open/faq:rotate-45 group-open/faq:border-primary-hover"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted">
                    {faq.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal
        className="absolute z-20 bottom-9 left-1/2 -translate-x-1/2 w-[90%] h-max sm:max-w-150 md:h-64 md:max-w-3xl lg:h-72 lg:max-w-4xl rounded-3xl pb-8 px-8 flex flex-col gap-4 living-border-soft"
        direction="bottom"
        delay={0.3 + faqs.length * 0.1}
      >
        <ContactCTA />
      </Reveal>
    </section>
  );
};
