import { beforeAll, afterEach, afterAll, vi } from 'vitest'
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { server } from './server'

window.HTMLElement.prototype.hasPointerCapture = vi.fn();
window.HTMLElement.prototype.setPointerCapture = vi.fn();
window.HTMLElement.prototype.releasePointerCapture = vi.fn();
window.HTMLElement.prototype.scrollIntoView = vi.fn();

global.ResizeObserver =
    global.ResizeObserver ??
    class ResizeObserver {
        observe() { }
        unobserve() { }
        disconnect() { }
    };

beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' })
})

afterEach(() => {
    server.resetHandlers();
    cleanup();
    vi.clearAllMocks();
    vi.useRealTimers();
});

afterAll(() => {
    server.close()
})