import { ArrowUpRightIcon } from "lucide-react";

import { WhatsAppIcon2 } from "@/components/icons/WhatsappIcon2";
import { LinkButtonService } from "@/components/ui/button/LinkButtonService";
import { getWhatsAppUrl } from "@/utils/whatsapp";

export const ContactCTA = () => {
  return (
    <div className="absolute z-20 bottom-9 left-1/2 -translate-x-1/2 w-[90%] h-max sm:max-w-150 md:h-64 md:max-w-3xl lg:h-72 lg:max-w-4xl rounded-3xl pb-8 px-8 flex flex-col gap-4 living-border-soft">
      <div className="flex justify-between items-center gap-2 text-sm text-primary font-semibold pt-8">
        <span className="uppercase">Vamos conversar</span> <ArrowUpRightIcon />
      </div>

      <div className="self-start flex flex-col gap-y-2 mt-auto">
        <h2 className="text-3xl md:text-5xl font-service-secondary">
          Sua próxima ideia começa aqui.
        </h2>

        <p className="max-w-2xl text-sm md:text-base text-foreground/70">
          Vamos transformar sua ideia em uma solução digital pensada para o seu
          negócio.
        </p>
      </div>

      <LinkButtonService
        classNameCustom="self-end mt-auto"
        href={getWhatsAppUrl("budget")}
      >
        Solicitar orçamento
        <WhatsAppIcon2 />
      </LinkButtonService>
    </div>
  );
};
