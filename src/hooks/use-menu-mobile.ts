"use client";

import { useContext } from "react";

import { MobileMenuContext } from "@/contexts/menu-mobile-context";

export const useMobileMenu = () => {
  const context = useContext(MobileMenuContext);

  if (!context)
    throw new Error("useMobileMenu must be used within MobileMenuProvider");
  return context;
};
