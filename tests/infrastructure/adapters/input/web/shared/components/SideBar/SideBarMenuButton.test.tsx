import { describe, test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import SideBarMenuButton from "@web/shared/components/SideBar/SideBarMenuButton";
import { useSidebar } from "@web/shared/components/ui/sidebar";

// Mock
vi.mock("@web/shared/components/ui/sidebar", () => ({
    useSidebar: vi.fn(),
}));

const mockedUseSidebar = vi.mocked(useSidebar);

describe("SideBarMenuButton", () => {
    test("deve chamar toggleSidebar ao clicar no botão", () => {
        const toggleSidebar = vi.fn();

        mockedUseSidebar.mockReturnValue({
            toggleSidebar,
        } as unknown as ReturnType<typeof useSidebar>);

        render(<SideBarMenuButton />);

        fireEvent.click(screen.getByRole("button"));

        expect(toggleSidebar).toHaveBeenCalledOnce();
    });
});
