"use client";

import * as m from "motion/react-m";
import { useMemo } from "react";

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
  const variants = useMemo(
    () => slide(direction, { delay, duration, distance }),
    [direction, delay, duration, distance],
  );

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
      className={className}
    >
      {children}
    </m.div>
  );
}
