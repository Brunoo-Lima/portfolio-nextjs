import type { Variants } from "motion/react";

export type Direction = "left" | "right" | "top" | "bottom" | "none";

export interface SlideOptions {
  delay?: number;
  duration?: number;
  distance?: number;
}

const offsets = (d: number): Record<Direction, { x?: number; y?: number }> => ({
  left: { x: -d },
  right: { x: d },
  top: { y: -d },
  bottom: { y: d },
  none: {},
});

export function slide(
  direction: Direction,
  { delay = 0, duration = 0.8, distance = 100 }: SlideOptions = {},
): Variants {
  return {
    hidden: { opacity: 0, ...offsets(distance)[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { delay, duration, ease: "easeOut" },
    },
  };
}

// Seus nomes atuais continuam funcionando:
export const slideFromLeft = (delay = 0) => slide("left", { delay });
export const slideFromRight = (delay = 0) => slide("right", { delay });
export const slideFromTop = slide("top", { delay: 0.5 });
export const slideFromBottom = slide("bottom", { delay: 0.5 });
export const visibleFromOpacityZero = slide("none", { delay: 0.5 });
