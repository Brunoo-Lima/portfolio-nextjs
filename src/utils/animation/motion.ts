import type { Variants } from "motion/react";

export type Direction = "left" | "right" | "top" | "bottom" | "none";

export interface SlideOptions {
  delay?: number;
  duration?: number;
  distance?: number;
}

const axis: Record<Direction, { x?: 1 | -1; y?: 1 | -1 }> = {
  left: { x: -1 },
  right: { x: 1 },
  top: { y: -1 },
  bottom: { y: 1 },
  none: {},
};

export function slide(
  direction: Direction,
  { delay = 0, duration = 0.6, distance = 32 }: SlideOptions = {},
): Variants {
  const { x = 0, y = 0 } = axis[direction];

  return {
    hidden: { opacity: 0, x: x * distance, y: y * distance },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { delay, duration, ease: "easeOut" },
    },
  };
}

export const staggerList = (stagger = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};
