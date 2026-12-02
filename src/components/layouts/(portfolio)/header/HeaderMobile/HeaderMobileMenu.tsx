"use client";

import { TranslatedNavLink } from "@/@types/ITypes";
import { useMobileMenu } from "@/hooks/use-menu-mobile";

import { MenuMobile } from "./MenuMobile";

export const HeaderMobileMenu = ({ links }: { links: TranslatedNavLink[] }) => {
  const { navbarOpen, handleOpenNavbar } = useMobileMenu();

  if (!navbarOpen) return null;

  return <MenuMobile links={links} onCloseNavbar={handleOpenNavbar} />;
};
