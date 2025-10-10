import { Variants } from "framer-motion";

/**
 * Reusable animation variants for consistent animations throughout the app
 */

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.5 },
  animate: { opacity: 1, scale: 1 },
};

export const slideInFromTop: Variants = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export const slideInFromLeft: Variants = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
};

export const rotateScaleIn: Variants = {
  initial: { scale: 0, rotate: -180 },
  animate: { scale: 1, rotate: 0 },
};

/**
 * Helper function to create infinite animation configs
 * Returns empty object if reduced motion is preferred
 */
export const createInfiniteAnimation = (
  shouldReduce: boolean,
  animation: Record<string, any>,
  transition: Record<string, any>
) => {
  if (shouldReduce) return {};
  return { animate: animation, transition };
};
