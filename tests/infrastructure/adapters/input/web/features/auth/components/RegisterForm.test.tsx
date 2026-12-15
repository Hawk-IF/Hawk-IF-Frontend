import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";

import RegisterForm from "@web/features/auth/components/RegisterForm";
import { useAuth } from "@web/shared/contexts/AuthContext";
import { useInstitutionsInfinite } from "@web/shared/hooks/useInstitutionsInfinite";
import { useCampusInfinite } from "@web/shared/hooks/useCampusInfinite";

vi.mock("@web/shared/contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@web/shared/hooks/useInstitutionsInfinite", () => ({
    useInstitutionsInfinite: vi.fn(),
}));

vi.mock("@web/shared/hooks/useCampusInfinite", () => ({
    useCampusInfinite: vi.fn(),
}));

vi.mock("@web/shared/components/ErrorAlert", () => ({
    default: ({ message, title }: { message?: string; title?: string }) =>
        message ? (
            <div role="alert">
                <span>{title}</span>
                <span>{message}</span>
            </div>
        ) : null,
}));

class MockIntersectionObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
}
vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

const INSTITUTION_1_ID = "11111111-1111-4111-8111-111111111111";
const INSTITUTION_2_ID = "22222222-2222-4222-8222-222222222222";
const CAMPUS_1_ID = "33333333-3333-4333-8333-333333333333";

const mockInstitutions = [
    { id: { value: INSTITUTION_1_ID }, name: "IFRN" },
    { id: { value: INSTITUTION_2_ID }, name: "UFC" },
];

const mockCampusesByInstitution = {
    [INSTITUTION_1_ID]: [
        {
            campus: {
                id: { value: CAMPUS_1_ID },
                name: "Campus Pau dos Ferros",
            },
            institution: {
                id: { value: INSTITUTION_1_ID },
                name: "IFRN",
            },
        },
    ],
    [INSTITUTION_2_ID]: [
        {
            campus: {
                id: {
                    value: "44444444-4444-4444-8444-444444444444",
                },
                name: "Campus Fortaleza",
            },
            institution: {
                id: { value: INSTITUTION_2_ID },
                name: "UFC",
            },
        },
    ],
};

function renderRegisterForm() {
    return render(
        <MemoryRouter initialEntries={["/auth/register"]}>
            <RegisterForm />
        </MemoryRouter>
    );
}

type AuthContextType = ReturnType<typeof useAuth>;

describe("RegisterForm", () => {
    const mutateMock = vi.fn();
    const resetMock = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();

        vi.mocked(useAuth).mockReturnValue({
            register: {
                mutate: mutateMock,
                reset: resetMock,
                isPending: false,
                error: null,
            },
        } as unknown as AuthContextType);

        vi.mocked(useInstitutionsInfinite).mockReturnValue({
            data: { pages: [{ data: mockInstitutions }] },
            isLoading: false,
            hasNextPage: false,
            isFetchingNextPage: false,
            fetchNextPage: vi.fn(),
        } as unknown as ReturnType<typeof useInstitutionsInfinite>);

        vi.mocked(useCampusInfinite).mockImplementation(
            (institutionId?: string) =>
                ({
                    data: institutionId
                        ? {
                            pages: [
                                {
                                    data: mockCampusesByInstitution[
                                        institutionId as keyof typeof mockCampusesByInstitution
                                    ] ?? [],
                                },
                            ],
                        }
                        : undefined,
                    isLoading: false,
                    hasNextPage: false,
                    isFetchingNextPage: false,
                    fetchNextPage: vi.fn(),
                }) as unknown as ReturnType<typeof useCampusInfinite>,
        );
    });

    test("deve renderizar o formulário corretamente com o select de Campus desabilitado inicialmente", () => {
        renderRegisterForm();

        expect(screen.getByLabelText("Nome")).toBeInTheDocument();
        expect(screen.getByLabelText("Email")).toBeInTheDocument();
        expect(screen.getByLabelText("Senha")).toBeInTheDocument();
        expect(screen.getByLabelText("Confirmar senha")).toBeInTheDocument();

        const institutionTrigger = screen.getByRole("combobox", {
            name: "Instituição",
        });
        const campusTrigger = screen.getByRole("combobox", { name: "Campus" });

        expect(institutionTrigger).toBeEnabled();
        expect(campusTrigger).toBeDisabled();
    });

    test("deve habilitar o select de Campus ao selecionar uma Instituição e resetar ao trocar de Instituição", async () => {
        const user = userEvent.setup();
        renderRegisterForm();

        const institutionTrigger = screen.getByRole("combobox", {
            name: "Instituição",
        });
        const campusTrigger = screen.getByRole("combobox", { name: "Campus" });

        await user.click(institutionTrigger);
        await user.click(await screen.findByRole("option", { name: "IFRN" }));

        expect(campusTrigger).toBeEnabled();

        await user.click(campusTrigger);
        await user.click(
            await screen.findByRole("option", { name: "Campus Pau dos Ferros" })
        );
        expect(campusTrigger).toHaveTextContent("Campus Pau dos Ferros");

        await user.click(institutionTrigger);
        await user.click(await screen.findByRole("option", { name: "UFC" }));

        expect(campusTrigger).not.toHaveTextContent("Campus Pau dos Ferros");
    });

    test("deve submeter os dados corretos quando todos os campos forem preenc@web/contexts/hidos corretamente", async () => {
        const user = userEvent.setup();
        renderRegisterForm();

        await user.type(screen.getByLabelText("Nome"), "Testador");
        await user.type(screen.getByLabelText("Email"), "teste@email.com");
        await user.type(screen.getByLabelText("Senha"), "SenhaForte@123");
        await user.type(
            screen.getByLabelText("Confirmar senha"),
            "SenhaForte@123"
        );

        await user.click(screen.getByRole("combobox", { name: "Instituição" }));
        await user.click(await screen.findByRole("option", { name: "IFRN" }));

        await user.click(screen.getByRole("combobox", { name: "Campus" }));
        await user.click(
            await screen.findByRole("option", { name: "Campus Pau dos Ferros" })
        );

        await user.click(screen.getByRole("button", { name: "Cadastrar" }));

        await waitFor(() => {
            expect(mutateMock).toHaveBeenCalledTimes(1);
            expect(mutateMock).toHaveBeenCalledWith({
                name: "Testador",
                email: "teste@email.com",
                password: "SenhaForte@123",
                campus_id: CAMPUS_1_ID,
            });
        });
    });

    test("deve exibir erros de validação e não chamar register.mutate se o formulário for submetido vazio", async () => {
        const user = userEvent.setup();
        renderRegisterForm();

        await user.click(screen.getByRole("button", { name: "Cadastrar" }));

        expect(
            await screen.findByText("Informe o nome do seu usuário.")
        ).toBeInTheDocument();
        expect(
            await screen.findByText("Informe um email válido.")
        ).toBeInTheDocument();
        expect(mutateMock).not.toHaveBeenCalled();
    });

    test("deve exibir erro quando as senhas não coincidirem", async () => {
        const user = userEvent.setup();
        renderRegisterForm();

        await user.type(screen.getByLabelText("Nome"), "Testador");
        await user.type(screen.getByLabelText("Email"), "teste@email.com");
        await user.type(screen.getByLabelText("Senha"), "SenhaForte@123");
        await user.type(
            screen.getByLabelText("Confirmar senha"),
            "OutraSenha@123"
        );

        await user.click(screen.getByRole("combobox", { name: "Instituição" }));
        await user.click(await screen.findByRole("option", { name: "IFRN" }));

        await user.click(screen.getByRole("combobox", { name: "Campus" }));
        await user.click(
            await screen.findByRole("option", { name: "Campus Pau dos Ferros" })
        );


        await user.click(screen.getByRole("button", { name: "Cadastrar" }));

        expect(
            await screen.findByText("As senhas não coincidem.")
        ).toBeInTheDocument();
        expect(mutateMock).not.toHaveBeenCalled();
    });

    test("deve exibir ErrorAlert quando register.error estiver preenchido", () => {
        vi.mocked(useAuth).mockReturnValue({
            register: {
                mutate: mutateMock,
                reset: resetMock,
                isPending: false,
                error: new Error("Email já cadastrado"),
            },
        } as unknown as AuthContextType);

        renderRegisterForm();

        expect(screen.getByRole("alert")).toHaveTextContent("Falha no cadastro");
        expect(screen.getByRole("alert")).toHaveTextContent("Email já cadastrado");
    });

    test("deve desabilitar o botão e exibir texto de carregamento enquanto isPending for true", () => {
        vi.mocked(useAuth).mockReturnValue({
            register: {
                mutate: mutateMock,
                reset: resetMock,
                isPending: true,
                error: null,
            },
        } as unknown as AuthContextType);

        renderRegisterForm();

        const submitBtn = screen.getByRole("button", { name: "Cadastrando..." });
        expect(submitBtn).toBeDisabled();
    });
});
