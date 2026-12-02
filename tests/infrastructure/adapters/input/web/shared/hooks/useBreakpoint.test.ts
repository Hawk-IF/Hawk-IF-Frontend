import { renderHook } from "@testing-library/react";
import { useWindowSize } from "usehooks-ts";
import { describe, test, expect, vi, beforeEach } from "vitest";

import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

vi.mock("usehooks-ts", () => ({
  useWindowSize: vi.fn(),
}));

describe("useBreakpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("deve retornar 'base' para telas menores que 640px (mobile pequeno)", () => {
    vi.mocked(useWindowSize).mockReturnValue({ width: 375, height: 812 });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current.activeBreakpoint).toBe("base");
    expect(result.current.isSm).toBe(false);
  });

  test("deve retornar 'sm' se largura for maior ou igual à 640px", () => {
    vi.mocked(useWindowSize).mockReturnValue({ width: 640, height: 800 });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current.activeBreakpoint).toBe("sm");
    expect(result.current.isSm).toBe(true);
    expect(result.current.isMd).toBe(false);
  });

  test("deve retornar 'md' se largura for maior ou igual à 768px", () => {
    vi.mocked(useWindowSize).mockReturnValue({ width: 800, height: 600 });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current.activeBreakpoint).toBe("md");
    expect(result.current.isSm).toBe(true);
    expect(result.current.isMd).toBe(true);
    expect(result.current.isLg).toBe(false);
  });

  test("deve retornar 'lg' se largura for maior ou igual à 1024px", () => {
    vi.mocked(useWindowSize).mockReturnValue({ width: 1024, height: 768 });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current.activeBreakpoint).toBe("lg");
    expect(result.current.isLg).toBe(true);
    expect(result.current.isXl).toBe(false);
  });

  test("deve retornar 'xl' se largura for maior ou igual à 1280px", () => {
    vi.mocked(useWindowSize).mockReturnValue({ width: 1366, height: 768 });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current.activeBreakpoint).toBe("xl");
    expect(result.current.isXl).toBe(true);
    expect(result.current.is2Xl).toBe(false);
  });

  test("deve retornar '2xl' se largura for maior ou igual à 1536px", () => {
    vi.mocked(useWindowSize).mockReturnValue({ width: 1920, height: 1080 });

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current.activeBreakpoint).toBe("2xl");
    expect(result.current.isSm).toBe(true);
    expect(result.current.isMd).toBe(true);
    expect(result.current.isLg).toBe(true);
    expect(result.current.isXl).toBe(true);
    expect(result.current.is2Xl).toBe(true);
  });
});
