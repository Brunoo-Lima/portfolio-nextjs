import React from "react";

import { cn } from "@/lib/utils";

interface IHeaderContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const HeaderContainer = ({
  children,
  className,
}: IHeaderContainerProps) => {
  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-30 mx-auto h-28 border-b border-primary/40",
        "bg-background/50 backdrop-blur-sm backdrop-saturate-50",
        "has-[#mobile-navigation.navbar-open]:bg-background",
        "has-[#mobile-navigation.navbar-open]:backdrop-blur-none",
        className,
      )}
    >
      {children}
    </header>
  );
};
