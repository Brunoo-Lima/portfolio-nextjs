import { useCallback, useEffect, useState } from "react";

const INSIDE_IDS = ["mobile-menu", "mobile-navigation"];

export const useMobile = () => {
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

  return { navbarOpen, handleOpenNavbar, closeNavbar };
};
