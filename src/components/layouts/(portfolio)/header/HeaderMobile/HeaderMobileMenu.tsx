"use client";

import { TranslatedNavLink } from "@/@types/ITypes";
import { useMobileMenu } from "@/hooks/use-menu-mobile";

import { DropdownMenuPortfolio } from "./DropdownMenuPortfolio";

export const HeaderMobileMenu = ({ links }: { links: TranslatedNavLink[] }) => {
  const { navbarOpen, closeNavbar } = useMobileMenu();

  if (!navbarOpen) return null;

  return (
    <DropdownMenuPortfolio
      links={links}
      isMenuOpen={navbarOpen}
      closeMenu={closeNavbar}
    />
  );
};
