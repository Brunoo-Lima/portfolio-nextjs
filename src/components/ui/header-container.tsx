import React from "react";

import { cn } from "@/lib/utils";

interface IHeaderContainerProps {
  children: React.ReactNode;
  navbarOpen?: boolean;
  className?: string;
}

export const HeaderContainer = ({
  children,
  navbarOpen,
  className,
}: IHeaderContainerProps) => {
  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-30 mx-auto h-28 border-b border-primary/40",
        navbarOpen
          ? "bg-background"
          : "bg-background/50 backdrop-blur-sm backdrop-saturate-50",
        className,
      )}
    >
      {children}
    </header>
  );
};
