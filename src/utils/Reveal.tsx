"use client";

import { motion, useInView, Variants } from "motion/react";
import { ReactNode, useRef } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  variants?: Variants;
  className?: string;
};

export function Reveal({ children, variants, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
