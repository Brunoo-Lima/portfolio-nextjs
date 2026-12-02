"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

type MobileMenuContextType = {
  navbarOpen: boolean;
  handleOpenNavbar: () => void;
  closeNavbar: () => void;
};

export const MobileMenuContext = createContext<MobileMenuContextType | null>(
  null,
);

const INSIDE_IDS = ["mobile-menu", "mobile-navigation"];

export const MobileMenuProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [navbarOpen, setNavbarOpen] = useState(false);

  const closeNavbar = useCallback(() => setNavbarOpen(false), []);
  const handleOpenNavbar = useCallback(
    () => setNavbarOpen((prev) => !prev),
    [],
  );

  useEffect(() => {
    if (!navbarOpen) return;

    function handleClickOutside(e: PointerEvent) {
      const target = e.target as Node;
      const isInside = INSIDE_IDS.some((id) =>
        document.getElementById(id)?.contains(target),
      );
      if (!isInside) setNavbarOpen(false);
    }

    document.addEventListener("pointerdown", handleClickOutside);
    return () =>
      document.removeEventListener("pointerdown", handleClickOutside);
  }, [navbarOpen]);

  const value = useMemo(
    () => ({ navbarOpen, handleOpenNavbar, closeNavbar }),
    [navbarOpen, handleOpenNavbar, closeNavbar],
  );

  return (
    <MobileMenuContext.Provider value={value}>
      {children}
    </MobileMenuContext.Provider>
  );
};
