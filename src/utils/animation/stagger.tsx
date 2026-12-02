"use client";

import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import { useMemo } from "react";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

interface StaggerListProps {
  stagger?: number;
  className?: string;
  children: React.ReactNode;
}

export function StaggerList({
  stagger = 0.08,
  className,
  children,
}: StaggerListProps) {
  const variants = useMemo<Variants>(
    () => ({
      hidden: {},
      visible: { transition: { staggerChildren: stagger } },
    }),
    [stagger],
  );

  return (
    <m.ul
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </m.ul>
  );
}

export function StaggerItem({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <m.li className={className} variants={itemVariants}>
      {children}
    </m.li>
  );
}
