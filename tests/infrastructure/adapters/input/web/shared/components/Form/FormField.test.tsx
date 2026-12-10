import { useEffect } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { describe, test, expect } from "vitest";

import FormField from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormField";

type TestFormValues = {
    TestField: string;
};

function FormFieldWrapper({
    type = "text",
    icon,
    errorMessage,
}: {
    type?: "text" | "email" | "password";
    icon?: LucideIcon;
    errorMessage?: string;
}) {
    const { control, setError } = useForm<TestFormValues>({
        defaultValues: { TestField: "" },
    });

    useEffect(() => {
        if (errorMessage) {
            setError("TestField", { type: "manual", message: errorMessage });
        }
    }, [errorMessage, setError]);

    return (
        <FormField
            control={control}
            name="TestField"
            label="Field"
            placeholder="Digite..."
            type={type}
            icon={icon}
        />
    );
}

describe("FormField", () => {
    test("deve renderizar o label vinculado ao input e permitir digitação", async () => {
        const user = userEvent.setup();
        render(<FormFieldWrapper />);

        const input = screen.getByLabelText("Field");
        expect(input).toHaveAttribute("placeholder", "Digite...");

        await user.type(input, "usuario@teste.com");
        expect(input).toHaveValue("usuario@teste.com");
    });

    test("deve renderizar o ícone quando passado via prop", () => {
        const { container } = render(<FormFieldWrapper icon={Mail} />);

        const svgIcon = container.querySelector("svg[aria-hidden='true']");
        expect(svgIcon).toBeInTheDocument();
    });

    test("não deve exibir o botão de mostrar senha quando type não for 'password'", () => {
        render(<FormFieldWrapper type="email" />);

        expect(
            screen.queryByRole("button", { name: /mostrar senha/i })
        ).not.toBeInTheDocument();
    });

    test("deve alternar a visibilidade da senha ao clicar no botão", async () => {
        const user = userEvent.setup();
        render(<FormFieldWrapper type="password" />);

        const input = screen.getByLabelText("Field");
        const toggleButton = screen.getByRole("button", { name: "Mostrar senha" });

        expect(input).toHaveAttribute("type", "password");
        expect(toggleButton).toHaveAttribute("aria-pressed", "false");

        await user.click(toggleButton);
        expect(input).toHaveAttribute("type", "text");
        expect(
            screen.getByRole("button", { name: "Ocultar senha" })
        ).toHaveAttribute("aria-pressed", "true");

        await user.click(toggleButton);
        expect(input).toHaveAttribute("type", "password");
    });

    test("deve exibir mensagem de erro e marcar o input como inválido", () => {
        render(<FormFieldWrapper errorMessage="Campo obrigatório" />);

        const input = screen.getByLabelText("Field");

        expect(input).toHaveAttribute("aria-invalid", "true");
        expect(screen.getByText("Campo obrigatório")).toBeInTheDocument();
    });
});
