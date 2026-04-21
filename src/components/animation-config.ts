import type { Easing } from "framer-motion";

export const EASE_OUT: Easing = [0.22, 1, 0.36, 1];

export const ANIM = {
  enter: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: (delay = 0) => ({
      duration: 0.6,
      delay,
      ease: EASE_OUT,
    }),
  },
  card: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: (index: number) => ({
      duration: 0.6,
      delay: 0.08 + index * 0.06,
      ease: EASE_OUT,
    }),
  },
  hover: {
    y: -6,
    scale: 1.01,
    transition: { duration: 0.2, ease: EASE_OUT },
  },
  tap: { scale: 0.97 },
};
