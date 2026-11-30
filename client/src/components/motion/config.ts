export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const VIEWPORT = {
  once: true,
  amount: 0.1,
  margin: "-10% 0px",
} as const;

export const FADE_UP_TRANSITION = {
  duration: 0.8,
  ease: EDITORIAL_EASE,
};
