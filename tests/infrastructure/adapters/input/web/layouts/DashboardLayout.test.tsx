
import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";

import DashboardLayout from "@web/layouts/DashboardLayout";
import { useSidebar } from "@web/shared/components/ui/sidebar";

vi.mock("@web/shared/components/SideBar/SideBar", () => ({
  default: () => <div data-testid="sidebar" />,
}));

vi.mock("@web/shared/components/Breadcrumb", () => ({
  default: () => <div data-testid="breadcrumb" />,
}));

vi.mock(
  "@web/shared/components/SideBar/SideBarMenuButton",
  () => ({
    default: () => <button data-testid="sidebar-menu-button" />,
  })
);

vi.mock("@web/shared/components/ui/sidebar", async (importOriginal) => {
  const actual = await importOriginal<
    typeof import("@web/shared/components/ui/sidebar")
  >();

  return {
    ...actual,
    useSidebar: vi.fn(),
  };
});

const mockedUseSidebar = vi.mocked(useSidebar);

function renderDashboard(isMobile: boolean, openMobile: boolean) {
  mockedUseSidebar.mockReturnValue({
    isMobile,
    openMobile
  } as ReturnType<typeof useSidebar>);

  return render(
    <MemoryRouter initialEntries={["/dashboard"]}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={<div>Conteúdo do dashboard</div>}
          />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe("DashboardLayout", () => {
  test("deve renderizar a estrutura do dashboard", () => {
    renderDashboard(false, false);

    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.getByText("Conteúdo do dashboard")).toBeInTheDocument();
  });

  test("deve renderizar o botão do menu em dispositivos móveis quando a sidebar não estver aberta", () => {
    renderDashboard(true, false);

    expect(
      screen.getByTestId("sidebar-menu-button")
    ).toBeInTheDocument();
  });

  test("não deve renderizar o botão do menu em dispositivos móveis quando a sidebar estver aberta", () => {
    renderDashboard(true, true);

    expect(
      screen.queryByTestId("sidebar-menu-button")
    ).not.toBeInTheDocument();
  });

  test("não deve renderizar o botão do menu em dispositivos desktop", () => {
    renderDashboard(false, false);

    expect(
      screen.queryByTestId("sidebar-menu-button")
    ).not.toBeInTheDocument();
  });
});
