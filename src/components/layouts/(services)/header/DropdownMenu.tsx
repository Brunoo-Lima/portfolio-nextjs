import { useEffect } from "react";

import { WhatsAppIcon2 } from "@/components/icons/WhatsappIcon2";
import { LinkButtonService } from "@/components/ui/button/LinkButtonService";
import { getWhatsAppUrl } from "@/utils/whatsapp";

import { navLinks } from "./HeaderService";
import { NavLink } from "./NavLink";

interface IDropdownMenuProps {
  isMenuOpen: boolean;
  closeMenu: () => void;
  t: (key: string) => string;
}

export const DropdownMenu = ({
  isMenuOpen,
  closeMenu,
  t,
}: IDropdownMenuProps) => {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 830px)");
    const handler = (e: MediaQueryListEvent) => e.matches && closeMenu();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [closeMenu]);

  return (
    <>
      <button
        type="button"
        aria-label="Fechar menu"
        aria-hidden={!isMenuOpen}
        tabIndex={isMenuOpen ? 0 : -1}
        onClick={closeMenu}
        className={`${isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"} fixed inset-x-0 top-28 z-0 h-[calc(100vh-112px)] w-screen bg-background/40 transition-opacity duration-300 tablet:hidden`}
      />

      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`${
          isMenuOpen
            ? "max-h-[calc(100vh-112px)] translate-y-0 py-6 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-3 overflow-hidden py-0 opacity-0"
        } relative z-10 grid gap-6 bg-background px-[6%] transition-[max-height,opacity,transform,padding] duration-300 ease-out tablet:hidden border-b border-border`}
      >
        <ul
          className="grid gap-2 text-foreground *:font-secondary *:text-lg *:border-b *:border-foreground/20 *:py-2 *:px-3 *:rounded-lg *:transition *:hover:bg-foreground/5"
          aria-label="Navegação mobile"
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <NavLink
                href={link.href}
                onClick={closeMenu}
                label={t(link.title)}
              />
            </li>
          ))}
        </ul>

        <LinkButtonService
          classNameCustom="py-2 px-2"
          href={getWhatsAppUrl("budget")}
        >
          {t("budget")}
          <WhatsAppIcon2 />
        </LinkButtonService>
      </div>
    </>
  );
};
