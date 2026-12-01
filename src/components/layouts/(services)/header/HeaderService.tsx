"use client";

import { useTranslations } from "next-intl";

import { WhatsAppIcon2 } from "@/components/icons/WhatsappIcon2";
import { ButtonMobileMenu } from "@/components/ui/button/ButtonMobileMenu";
import { LinkButtonService } from "@/components/ui/button/LinkButtonService";
import { HeaderContainer } from "@/components/ui/header-container";
import { Logo } from "@/components/ui/logo";
import { useMobile } from "@/hooks/use-mobile";
import { slideFromLeft, slideFromRight } from "@/utils/motion";
import { Reveal } from "@/utils/Reveal";
import { getWhatsAppUrl } from "@/utils/whatsapp";

import { DropdownMenu } from "./DropdownMenu";
import { NavLink } from "./NavLink";

export type NavLinksProps = {
  title: string;
  id: number;
  href: string;
};

export const navLinks: NavLinksProps[] = [
  { id: 1, title: "services", href: "#" },
  { id: 2, title: "projects", href: "#projects" },
  { id: 3, title: "differentials", href: "#differentials" },
  { id: 4, title: "process", href: "#process" },
  { id: 5, title: "doubts", href: "#doubts" },
];

export const HeaderService = () => {
  const t = useTranslations("ServiceHeader");
  const { navbarOpen, handleOpenNavbar, closeNavbar } = useMobile();

  return (
    <HeaderContainer navbarOpen={navbarOpen}>
      <div className="flex flex-wrap items-center justify-between mx-auto p-8 lg:container">
        <Reveal variants={slideFromLeft(0.2)}>
          <Logo href="/servicos" />
        </Reveal>

        <ButtonMobileMenu
          onOpenNavbar={handleOpenNavbar}
          openNavbar={navbarOpen}
          className="tablet:hidden"
        />

        <div className="hidden tablet:flex tablet:items-center tablet:space-x-6 tablet:w-auto">
          <Reveal variants={slideFromRight(0.2)}>
            <ul className="flex gap-4 items-center md:flex-row md:space-x-3 mt-0">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <NavLink href={link.href} label={t(link.title)} />
                </li>
              ))}
            </ul>
          </Reveal>

          <LinkButtonService
            classNameCustom="py-2 px-2"
            href={getWhatsAppUrl("budget")}
          >
            {t("budget")}
            <WhatsAppIcon2 />
          </LinkButtonService>
        </div>
      </div>

      <DropdownMenu t={t} closeMenu={closeNavbar} isMenuOpen={navbarOpen} />
    </HeaderContainer>
  );
};
