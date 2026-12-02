import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";

import LoginForm from "@web/features/auth/components/LoginForm";
import { useAuth } from "@web/contexts/AuthContext";
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

vi.mock("@web/contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@web/shared/hooks/useBreakpoint", () => ({
    useBreakpoint: vi.fn(),
}));

vi.mock("@web/features/auth/components/Logo", () => ({
    default: () => <div data-testid="logo-component">Logo</div>,
}));

vi.mock("@web/shared/components/ErrorAlert", () => ({
    default: ({ message }: { message?: string }) =>
        message ? <div data-testid="error-alert">{message}</div> : null,
}));

type AuthContextType = ReturnType<typeof useAuth>;
type BreakpointType = ReturnType<typeof useBreakpoint>;

describe("LoginForm", () => {
    const mockMutate = vi.fn();
    const mockReset = vi.fn();

    const defaultAuthValues: Partial<AuthContextType> = {
        loginWithSystem: {
            mutate: mockMutate,
            isPending: false,
            error: null,
            reset: mockReset,
        } as unknown as AuthContextType["loginWithSystem"],
    };

    const defaultBreakpointValues: Partial<BreakpointType> = {
        isXl: false,
        isMd: false,
    };

    beforeEach(() => {
        vi.clearAllMocks();

        vi.mocked(useAuth, { partial: true }).mockReturnValue(defaultAuthValues);
        vi.mocked(useBreakpoint, { partial: true }).mockReturnValue(defaultBreakpointValues);
    });

    test("deve renderizar o formulário de login corretamente", () => {
        render(
            <MemoryRouter>
                <LoginForm />
            </MemoryRouter>
        );

        expect(screen.getByRole("heading", { name: "Seja bem-vindo ao Hawk IF!" })).toBeInTheDocument();
        expect(screen.getByLabelText("Email")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Digite seu email aqui")).toBeInTheDocument();
        expect(screen.getByLabelText("Senha")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Digite sua senha aqui")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Continuar com SUAP" })).toBeDisabled();
        expect(screen.getByText("Cadastre-se")).toHaveAttribute("href", "/auth/register");
    });

    test("deve exibir erros de validação do Zod se o formulário for submetido vazio", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <LoginForm />
            </MemoryRouter>
        );

        const submitButton = screen.getByRole("button", { name: "Entrar" });
        await user.click(submitButton);

        expect(await screen.findByText("Informe um email válido.")).toBeInTheDocument();
        expect(await screen.findByText("Informe sua senha.")).toBeInTheDocument();
        expect(mockMutate).not.toHaveBeenCalled();
    });

    test("deve chamar loginWithSystem.mutate com os dados corretos ao preencher e submeter o formulário", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <LoginForm />
            </MemoryRouter>
        );

        const emailInput = screen.getByLabelText("Email");
        const passwordInput = screen.getByLabelText("Senha");
        const submitButton = screen.getByRole("button", { name: "Entrar" });

        await user.type(emailInput, "usuario@email.com");
        await user.type(passwordInput, "SenhaForte@123");
        await user.click(submitButton);

        await waitFor(() => {
            expect(mockMutate).toHaveBeenCalledTimes(1);
            expect(mockMutate).toHaveBeenCalledWith({
                email: "usuario@email.com",
                password: "SenhaForte@123",
            });
        });
    });

    test("deve exibir o alerta de erro caso ocorra falha na autenticação", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            ...defaultAuthValues,
            loginWithSystem: {
                ...defaultAuthValues.loginWithSystem,
                error: { message: "Credenciais inválidas" },
            },
        } as AuthContextType);

        render(
            <MemoryRouter>
                <LoginForm />
            </MemoryRouter>
        );

        expect(screen.getByTestId("error-alert")).toHaveTextContent("Credenciais inválidas");
    });

    test("deve desabilitar o botão e alterar o texto/estado quando estiver pendente (isPending)", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            ...defaultAuthValues,
            loginWithSystem: {
                ...defaultAuthValues.loginWithSystem,
                isPending: true,
            },
        } as AuthContextType);

        render(
            <MemoryRouter>
                <LoginForm />
            </MemoryRouter>
        );

        const submitButton = screen.getByRole("button", { name: "Entrando..." });
        expect(submitButton).toBeDisabled();
    });
});