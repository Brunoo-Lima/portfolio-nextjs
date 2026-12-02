import { NavLinksProps } from "@/@types/ITypes";
import { WhatsAppIcon2 } from "@/components/icons/WhatsappIcon2";
import { LinkButtonService } from "@/components/ui/button/LinkButtonService";
import { HeaderContainer } from "@/components/ui/header-container";
import { Logo } from "@/components/ui/logo";
import { MobileMenuProvider } from "@/contexts/menu-mobile-context";
import { getWhatsAppUrl } from "@/utils/whatsapp";

import { HeaderMobileButton } from "../../../ui/HeaderMobile/HeaderMobileButton";
import { HeaderDropdown } from "./HeaderMobile/HeaderDropdown";
import { NavLink } from "./NavLink";

export const navLinks: NavLinksProps[] = [
  { id: 1, title: "Serviços", href: "#servicos" },
  { id: 2, title: "Projetos", href: "#projetos" },
  { id: 3, title: "Diferenciais", href: "#diferenciais" },
  { id: 4, title: "Processo", href: "#processo" },
  { id: 5, title: "Dúvidas", href: "#duvidas" },
];

export const HeaderService = () => {
  return (
    <HeaderContainer>
      <MobileMenuProvider>
        <div className="flex flex-wrap items-center justify-between mx-auto p-8 lg:container">
          <Logo href="/servicos" />

          <HeaderMobileButton />

          <div className="hidden tablet:flex tablet:items-center tablet:space-x-6 tablet:w-auto">
            <ul className="flex gap-4 items-center md:flex-row md:space-x-3 mt-0">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <NavLink href={link.href} label={link.title} />
                </li>
              ))}
            </ul>

            <LinkButtonService
              classNameCustom="py-2 px-2"
              href={getWhatsAppUrl("budget")}
            >
              Orçamento
              <WhatsAppIcon2 />
            </LinkButtonService>
          </div>
        </div>

        <HeaderDropdown />
      </MobileMenuProvider>
    </HeaderContainer>
  );
};
