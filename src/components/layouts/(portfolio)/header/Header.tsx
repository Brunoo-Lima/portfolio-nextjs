"use client";

import { useLocale, useTranslations } from "next-intl";

import { ButtonMobileMenu } from "@/components/ui/button/ButtonMobileMenu";
import { HeaderContainer } from "@/components/ui/header-container";
import { Logo } from "@/components/ui/logo";
import { useMobile } from "@/hooks/use-mobile";
import { Reveal } from "@/utils/Reveal";

import { MenuMobile } from "./MenuMobile";
import { NavLink } from "./NavLink";
import { SwitcherLanguage } from "./SwitcherLanguage";

export type NavLinksProps = {
  title: string;
  id: number;
  href: string;
};

const navLinks: NavLinksProps[] = [
  { id: 1, title: "about", href: "#about" },
  { id: 2, title: "experience", href: "#experience" },
  { id: 3, title: "techs", href: "#techs" },
  { id: 4, title: "projects", href: "#projects" },
  { id: 5, title: "services", href: "/servicos" },
];

export const Header = () => {
  const t = useTranslations("Header");
  const locale = useLocale();
  const { navbarOpen, handleOpenNavbar } = useMobile();

  const visibleNavLinks = navLinks.filter((link) => {
    if (link.href === "/servicos" && locale === "en") {
      return false;
    }

    return true;
  });

  return (
    <HeaderContainer>
      <div className="flex flex-wrap items-center justify-between mx-auto p-8 lg:container">
        <Reveal direction="none">
          <Logo href="/" />
        </Reveal>

        <ButtonMobileMenu
          onOpenNavbar={handleOpenNavbar}
          openNavbar={navbarOpen}
          className="tablet:hidden"
        />

        <div
          className="hidden tablet:flex tablet:items-center tablet:gap-x-6 tablet:w-auto"
          id="navbar"
        >
          <Reveal direction="right" delay={0.2}>
            <ul className="flex gap-4 items-center md:flex-row md:space-x-3 mt-0">
              {visibleNavLinks.map((link) => (
                <li key={link.id}>
                  <NavLink href={link.href} label={t(link.title)} />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="none" delay={0.3 + visibleNavLinks.length * 0.1}>
            <SwitcherLanguage />
          </Reveal>
        </div>
      </div>

      {navbarOpen && (
        <MenuMobile
          links={visibleNavLinks}
          t={t}
          onCloseNavbar={handleOpenNavbar}
        />
      )}
    </HeaderContainer>
  );
};
