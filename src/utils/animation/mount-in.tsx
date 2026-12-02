"use client";

import * as m from "motion/react-m";

interface MountInProps {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export function MountIn({ delay = 0, className, children }: MountInProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
