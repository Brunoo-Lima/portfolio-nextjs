import { getLocale, getTranslations } from "next-intl/server";

import { NavLinksProps, TranslatedNavLink } from "@/@types/ITypes";
import { HeaderContainer } from "@/components/ui/header-container";
import { Logo } from "@/components/ui/logo";
import { MobileMenuProvider } from "@/contexts/menu-mobile-context";
import { Reveal } from "@/utils/Reveal";

import { HeaderMobileButton } from "./HeaderMobile/HeaderMobileButton";
import { HeaderMobileMenu } from "./HeaderMobile/HeaderMobileMenu";
import { NavLink } from "./NavLink";
import { SwitcherLanguage } from "./SwitcherLanguage";

const navLinks: NavLinksProps[] = [
  { id: 1, title: "about", href: "#about" },
  { id: 2, title: "experience", href: "#experience" },
  { id: 3, title: "techs", href: "#techs" },
  { id: 4, title: "projects", href: "#projects" },
  { id: 5, title: "services", href: "/servicos" },
];

export const Header = async () => {
  const t = await getTranslations("Header");
  const locale = await getLocale();

  const visibleNavLinks: TranslatedNavLink[] = navLinks
    .filter((link) => !(link.href === "/servicos" && locale === "en"))
    .map((link) => ({
      id: link.id,
      href: link.href,
      label: t(link.title),
    }));

  return (
    <HeaderContainer>
      <MobileMenuProvider>
        <div className="flex flex-wrap items-center justify-between mx-auto p-8 lg:container">
          <Reveal direction="none">
            <Logo href="/" />
          </Reveal>

          <HeaderMobileButton />

          <div
            className="hidden tablet:flex tablet:items-center tablet:gap-x-6 tablet:w-auto"
            id="navbar"
          >
            <Reveal direction="right" delay={0.2}>
              <ul className="flex gap-4 items-center md:flex-row md:space-x-3 mt-0">
                {visibleNavLinks.map((link) => (
                  <li key={link.id}>
                    <NavLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal direction="none" delay={0.3 + visibleNavLinks.length * 0.1}>
              <SwitcherLanguage />
            </Reveal>
          </div>
        </div>

        <HeaderMobileMenu links={visibleNavLinks} />
      </MobileMenuProvider>
    </HeaderContainer>
  );
};
