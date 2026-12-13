import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";

import StatusRoomsOverview from "@web/features/home/components/StatusRoomsOverview";
import { useMonitor } from "@web/shared/hooks/useMonitor";

vi.mock("@web/shared/hooks/useMonitor", () => ({
    useMonitor: vi.fn(),
}));

vi.mock("@web/features/home/components/StatusRoomCard", () => ({
    default: ({ label, value, isLoading }: {
        label: string;
        value: number;
        isLoading: boolean;
    }) => (
        <div>
            <span>{label}</span>
            <span>{value}</span>
            <span>{isLoading ? "Carregando" : "Carregado"}</span>
        </div>
    ),
}));

vi.mock("@web/shared/components/ErrorAlert", () => ({
    default: ({ title, message }: {
        title: string;
        message: string;
    }) => (
        <div role="alert">
            <span>{title}</span>
            <span>{message}</span>
        </div>
    ),
}));

const mockedUseMonitor = vi.mocked(useMonitor);

describe("StatusRoomsOverview", () => {
    beforeEach(() => {
        vi.clearAllMocks();

        mockedUseMonitor.mockReturnValue({
            data: null,
            error: null,
            isConnected: true,
        });
    });

    test("deve exibir os cards com valores zerados inicialmente", () => {
        render(<StatusRoomsOverview />);

        expect(screen.getByText("Salas Livres")).toBeInTheDocument();
        expect(screen.getByText("Salas Ocupadas")).toBeInTheDocument();
        expect(screen.getByText("Salas Inacessíveis")).toBeInTheDocument();
        expect(screen.getByText("Total de Salas")).toBeInTheDocument();

        expect(screen.getAllByText("0")).toHaveLength(4);
    });

    test("deve exibir as quantidades recebidas e calcular o total", () => {
        mockedUseMonitor.mockReturnValue({
            data: {
                Free: 10,
                Used: 5,
                Inaccessible: 2,
            },
            error: null,
            isConnected: true,
        });

        render(<StatusRoomsOverview />);

        expect(screen.getByText("Salas Livres").nextElementSibling).toHaveTextContent("10");
        expect(screen.getByText("Salas Ocupadas").nextElementSibling).toHaveTextContent("5");
        expect(screen.getByText("Salas Inacessíveis").nextElementSibling).toHaveTextContent("2");
        expect(screen.getByText("Total de Salas").nextElementSibling).toHaveTextContent("17");
    });

    test("deve exibir alerta quando ocorrer um erro", () => {
        mockedUseMonitor.mockReturnValue({
            data: null,
            error: new Error("Falha na conexão"),
            isConnected: false,
        });

        render(<StatusRoomsOverview />);

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Não foi possível buscar o estado das salas.",
        );
        expect(screen.getByRole("alert")).toHaveTextContent("Falha na conexão");
    });

    test("deve indicar carregamento quando não estiver conectado", () => {
        mockedUseMonitor.mockReturnValue({
            data: null,
            error: null,
            isConnected: false,
        });

        render(<StatusRoomsOverview />);

        expect(screen.getAllByText("Carregando")).toHaveLength(4);
    });
});