"use client";

import { ButtonMobileMenu } from "@/components/ui/button/ButtonMobileMenu";
import { useMobileMenu } from "@/hooks/use-menu-mobile";

export const HeaderMobileButton = () => {
  const { navbarOpen, handleOpenNavbar } = useMobileMenu();

  return (
    <ButtonMobileMenu
      onOpenNavbar={handleOpenNavbar}
      openNavbar={navbarOpen}
      className="tablet:hidden"
    />
  );
};
