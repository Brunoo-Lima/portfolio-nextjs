"use client";

import { createContext } from "react";

import { useMobile } from "@/hooks/use-mobile";

type MobileMenuContextType = ReturnType<typeof useMobile>;

export const MobileMenuContext = createContext<MobileMenuContextType | null>(
  null,
);

export const MobileMenuProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const value = useMobile();

  return (
    <MobileMenuContext.Provider value={value}>
      {children}
    </MobileMenuContext.Provider>
  );
};
