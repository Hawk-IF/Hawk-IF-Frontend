import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";

import LoginForm from "@web/features/auth/components/LoginForm";
import { useAuth } from "@web/shared/contexts/AuthContext";

vi.mock("@web/shared/contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@web/shared/components/ErrorAlert", () => ({
    default: ({ message }: { message?: string }) =>
        message ? <div data-testid="error-alert">{message}</div> : null,
}));

type AuthContextType = ReturnType<typeof useAuth>;

function renderLoginForm() {
    return render(
        <MemoryRouter>
            <LoginForm />
        </MemoryRouter>
    );
}

describe("LoginForm", () => {
    const mockLoginWithSystem = vi.fn();
    const mockLoginWithSuap = vi.fn();
    const mockReset = vi.fn();

    const defaultAuthValues = {
        loginWithSystem: {
            mutate: mockLoginWithSystem,
            isPending: false,
            error: null,
            reset: mockReset,
        },
        loginWithSuap: {
            mutate: mockLoginWithSuap,
            isPending: false,
            error: null,
            reset: mockReset,
        },
    } as unknown as ReturnType<typeof useAuth>;

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useAuth).mockReturnValue(defaultAuthValues);
    });

    test("deve renderizar o formulário de login corretamente", () => {
        renderLoginForm();

        expect(screen.getByLabelText("Usuário")).toBeInTheDocument();
        expect(screen.getByLabelText("Senha")).toBeInTheDocument();

        expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Continuar com SUAP" })).toBeInTheDocument();

        expect(screen.getByRole("link", { name: "Cadastre-se" }))
            .toHaveAttribute("href", "/auth/register");
    });

    test("deve exibir erros de validação do Zod se o formulário for submetido vazio", async () => {
        const user = userEvent.setup();
        renderLoginForm();

        await user.click(screen.getByRole("button", { name: "Entrar" }));

        expect(await screen.findByText("Informe um email ou matrícula válido.")).toBeInTheDocument();
        expect(screen.getByText("Informe sua senha.")).toBeInTheDocument();

        expect(mockLoginWithSystem).not.toHaveBeenCalled();
    });

    test("deve chamar loginWithSystem.mutate com os dados corretos ao preencher e submeter o formulário", async () => {
        const user = userEvent.setup();
        renderLoginForm();

        await user.type(screen.getByLabelText("Usuário"), "usuario@email.com");
        await user.type(screen.getByLabelText("Senha"), "SenhaForte@123");

        await user.click(screen.getByRole("button", { name: "Entrar" }));

        expect(mockLoginWithSystem).toHaveBeenCalledOnce();
        expect(mockLoginWithSystem).toHaveBeenCalledWith({
            identifier: "usuario@email.com",
            password: "SenhaForte@123",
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

        renderLoginForm();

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

        renderLoginForm();

        const submitButton = screen.getByRole("button", { name: "Entrando..." });
        expect(submitButton).toBeDisabled();
    });

    test("deve chamar loginWithSuap.mutate ao clicar no botão SUAP", async () => {
        const user = userEvent.setup();
        renderLoginForm();

        await user.click(screen.getByRole("button", { name: "Continuar com SUAP" }));

        expect(mockLoginWithSuap).toHaveBeenCalledOnce();
        expect(mockLoginWithSystem).not.toHaveBeenCalled();
    });

    test("deve desabilitar o botão SUAP enquanto a autenticação estiver pendente", () => {
        vi.mocked(useAuth).mockReturnValue({
            ...defaultAuthValues,
            loginWithSuap: {
                ...defaultAuthValues.loginWithSuap,
                isPending: true,
            },
        } as AuthContextType);

        renderLoginForm();

        expect(
            screen.getByRole("button", { name: "Continuar com SUAP" })
        ).toBeDisabled();
    });
});