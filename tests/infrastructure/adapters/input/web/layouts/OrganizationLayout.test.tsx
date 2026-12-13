import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, test, expect, vi } from "vitest";

import OrganizationLayout from "@web/layouts/OrganizationLayout";

const mockUseRoutes = vi.fn();

vi.mock("@web/shared/contexts/RoutesContext", () => ({
  useRoutes: () => mockUseRoutes(),
}));

vi.mock("@web/shared/components/HeaderPage", () => ({
  default: ({ title, paragraph }: {
    title: string;
    paragraph: string;
  }) => (
    <header data-testid="header-page">
      <h1>{title}</h1>
      <p>{paragraph}</p>
    </header>
  ),
}));

const routes = [
  {
    id: "organization",
    path: "/organization",
    label: "Organização",
    description: "Gerencie sua organização.",
    icon: "Building",
  },
];

const renderLayout = (initialEntry = "/organization") => {
  mockUseRoutes.mockReturnValue({
    allRoutes: routes,
  });

  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route element={<OrganizationLayout />}>
          <Route
            path="*"
            element={<div data-testid="outlet">Conteúdo</div>}
          />
        </Route>
      </Routes>
    </MemoryRouter>
  );
};

describe("OrganizationLayout", () => {
  test("deve renderizar o cabeçalho da rota correspondente", () => {
    renderLayout();

    expect(screen.getByTestId("header-page")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Organização" }))
      .toBeInTheDocument();
    expect(screen.getByText("Gerencie sua organização."))
      .toBeInTheDocument();
  });

  test("não deve renderizar o cabeçalho quando não encontrar uma rota", () => {
    renderLayout("/organization/unknown");

    expect(screen.queryByTestId("header-page")).not.toBeInTheDocument();
  });
});