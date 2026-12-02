import { useWindowSize } from "usehooks-ts";

const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS | "base";

export function useBreakpoint() {
  const { width, height } = useWindowSize();

  const isSm = width >= BREAKPOINTS.sm;
  const isMd = width >= BREAKPOINTS.md;
  const isLg = width >= BREAKPOINTS.lg;
  const isXl = width >= BREAKPOINTS.xl;
  const is2Xl = width >= BREAKPOINTS["2xl"];

  const activeBreakpoint: Breakpoint = is2Xl
    ? "2xl"
    : isXl
      ? "xl"
      : isLg
        ? "lg"
        : isMd
          ? "md"
          : isSm
            ? "sm"
            : "base";

  return {
    width,
    height,
    isSm,
    isMd,
    isLg,
    isXl,
    is2Xl,
    activeBreakpoint,
  };
}
