import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";

import LoginWithDevelopmentForm from "@web/features/auth/components/LoginWithDevelopmentForm";
import { useAuth } from "@web/shared/contexts//AuthContext";

vi.mock("@web/shared/contexts//AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@web/shared/components/ErrorAlert", () => ({
    default: ({ message }: { message?: string }) =>
        message ? <div data-testid="error-alert">{message}</div> : null,
}));

type AuthContextType = ReturnType<typeof useAuth>;

function renderLoginWithDevelopmentForm() {
    return render(
        <MemoryRouter>
            <LoginWithDevelopmentForm />
        </MemoryRouter>
    );
}

describe("LoginWithDevelopmentForm", () => {
    const mockMutate = vi.fn();
    const mockReset = vi.fn();

    const defaultAuthValues = {
        loginWithDevelopment: {
            mutate: mockMutate,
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
        renderLoginWithDevelopmentForm();

        expect(screen.getByLabelText("Email")).toBeInTheDocument();

        expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();

        expect(screen.getByRole("link", { name: "Cadastre-se" }))
            .toHaveAttribute("href", "/auth/register");
    });

    test("deve exibir erros de validação do Zod se o formulário for submetido vazio", async () => {
        const user = userEvent.setup();
        renderLoginWithDevelopmentForm();

        await user.click(screen.getByRole("button", { name: "Entrar" }));

        expect(await screen.findByText("Informe um email válido.")).toBeInTheDocument();

        expect(mockMutate).not.toHaveBeenCalled();
    });

    test("deve chamar loginWithDevelopment.mutate com os dados corretos ao preencher e submeter o formulário", async () => {
        const user = userEvent.setup();
        renderLoginWithDevelopmentForm();

        await user.type(screen.getByLabelText("Email"), "usuario@email.com");

        await user.click(screen.getByRole("button", { name: "Entrar" }));

        expect(mockMutate).toHaveBeenCalledOnce();
        expect(mockMutate).toHaveBeenCalledWith({
            email: "usuario@email.com",
        });
    });

    test("deve exibir o alerta de erro caso ocorra falha na autenticação", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            ...defaultAuthValues,
            loginWithDevelopment: {
                ...defaultAuthValues.loginWithDevelopment,
                error: { message: "Credenciais inválidas" },
            },
        } as AuthContextType);

        renderLoginWithDevelopmentForm();

        expect(screen.getByTestId("error-alert")).toHaveTextContent("Credenciais inválidas");
    });

    test("deve desabilitar o botão e alterar o texto/estado quando estiver pendente (isPending)", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            ...defaultAuthValues,
            loginWithDevelopment: {
                ...defaultAuthValues.loginWithDevelopment,
                isPending: true,
            },
        } as AuthContextType);

        renderLoginWithDevelopmentForm();

        const submitButton = screen.getByRole("button", { name: "Entrando..." });
        expect(submitButton).toBeDisabled();
    });
});