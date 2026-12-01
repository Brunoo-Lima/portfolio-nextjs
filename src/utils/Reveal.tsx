"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

import { Direction, slide, SlideOptions } from "./motion";

interface RevealProps extends SlideOptions {
  direction?: Direction;
  once?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Reveal({
  direction = "bottom",
  delay,
  duration,
  distance,
  once = true,
  className,
  children,
}: RevealProps) {
  const reduce = useReducedMotion();
  const variants = slide(reduce ? "none" : direction, {
    delay,
    duration,
    distance,
  });

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      style={{ willChange: "transform, opacity" }}
      viewport={{ once, amount: 0.3 }}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
