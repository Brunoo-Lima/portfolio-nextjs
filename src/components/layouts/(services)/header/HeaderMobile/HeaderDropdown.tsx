"use client";

import { useMobileMenu } from "@/hooks/use-menu-mobile";

import { DropdownMenu } from "./DropdownMenu";

export const HeaderDropdown = () => {
  const { navbarOpen, closeNavbar } = useMobileMenu();

  return <DropdownMenu closeMenu={closeNavbar} isMenuOpen={navbarOpen} />;
};
