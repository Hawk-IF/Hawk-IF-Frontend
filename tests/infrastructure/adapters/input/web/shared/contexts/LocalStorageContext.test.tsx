import {
    describe,
    test,
    expect,
    beforeEach,
} from "vitest";

import { act, renderHook } from "@testing-library/react";
import {
    LocalStorageProvider,
    STORAGE_KEYS,
    useLocalStorage,
} from "@web/shared/contexts/LocalStorageContext";

describe("LocalStorageContext", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    const renderLocalStorage = () =>
        renderHook(() => useLocalStorage(), {
            wrapper: LocalStorageProvider,
        });

    test("deve disponibilizar os atalhos vazios por padrão", () => {
        const { result } = renderLocalStorage();

        expect(result.current.quickAccessIds).toEqual([
            null, null, null, null,
        ]);
    });

    test("deve recuperar os atalhos salvos no localStorage", () => {
        const savedIds = ["dashboard.home", null, "organization.home", null];

        localStorage.setItem(
            STORAGE_KEYS.QUICK_ACCESS,
            JSON.stringify(savedIds),
        );

        const { result } = renderLocalStorage();

        expect(result.current.quickAccessIds).toEqual(savedIds);
    });

    test("deve atualizar e persistir os atalhos", () => {
        const { result } = renderLocalStorage();
        const newIds = ["dashboard.home", null, null, null];

        act(() => {
            result.current.setQuickAccessIds(newIds);
        });

        expect(result.current.quickAccessIds).toEqual(newIds);
        expect(localStorage.getItem(STORAGE_KEYS.QUICK_ACCESS))
            .toBe(JSON.stringify(newIds));
    });

    test("deve remover os atalhos salvos", () => {
        const { result } = renderLocalStorage();

        act(() => {
            result.current.setQuickAccessIds(["dashboard.home", null]);
        });

        act(() => {
            result.current.removeQuickAccessIds();
        });

        expect(result.current.quickAccessIds).toEqual([
            null, null, null, null,
        ]);
        expect(localStorage.getItem(STORAGE_KEYS.QUICK_ACCESS)).toBeNull();
    });

    test("deve limpar todos os dados do contexto", () => {
        const { result } = renderLocalStorage();

        act(() => {
            result.current.setQuickAccessIds(["dashboard.home"]);
        });

        act(() => {
            result.current.clearAllStorage();
        });

        expect(result.current.quickAccessIds).toEqual([
            null, null, null, null,
        ]);
        expect(localStorage.getItem(STORAGE_KEYS.QUICK_ACCESS)).toBeNull();
    });

    test("deve lançar erro quando utilizado fora do provider", () => {
        expect(() => renderHook(() => useLocalStorage()))
            .toThrow("useLocalStorage deve ser usado dentro de um LocalStorageProvider");
    });
});