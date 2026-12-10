import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import { useForm } from "react-hook-form";
import { Building2 } from "lucide-react";
import type { ReactNode } from "react";

import FormSelect from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormSelect";

type FormValues = {
    campus_id: string;
};

const options = [
    { label: "Campus Pau dos Ferros", value: "campus-pf" },
    { label: "Campus Mossoró", value: "campus-mo" },
    { label: "Campus Natal", value: "campus-na" },
];

type FormSelectWrapperProps = {
    defaultValues?: Partial<FormValues>;
    selectOptions?: typeof options;
    disabled?: boolean;
    withIcon?: boolean;
    errorMessage?: string;
    children?: ReactNode;
    onSubmit?: (data: FormValues) => void;
};

function FormSelectWrapper({
    defaultValues = { campus_id: "" },
    selectOptions = options,
    disabled = false,
    withIcon = false,
    errorMessage,
    children,
    onSubmit = vi.fn(),
}: FormSelectWrapperProps) {
    const { control, setError, handleSubmit } = useForm<FormValues>({
        defaultValues,
        mode: "onSubmit",
    });

    const handleFormSubmit = (data: FormValues) => {
        if (errorMessage) {
            setError("campus_id", { type: "manual", message: errorMessage });
            return;
        }
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)}>
            <FormSelect
                control={control}
                name="campus_id"
                label="Campus"
                placeholder="Selecione um campus"
                options={selectOptions}
                icon={withIcon ? Building2 : undefined}
                disabled={disabled}
            >
                {children}
            </FormSelect>
            <button type="submit">Enviar</button>
        </form>
    );
}

describe("FormSelect", () => {
    test("deve renderizar o label e o placeholder corretamente", () => {
        render(<FormSelectWrapper />);

        expect(screen.getByLabelText("Campus")).toBeInTheDocument();
        expect(screen.getByText("Selecione um campus")).toBeInTheDocument();
    });

    test("deve exibir o valor inicial quando defaultValues for informado", () => {
        render(<FormSelectWrapper defaultValues={{ campus_id: "campus-pf" }} />);

        expect(screen.getByRole("combobox")).toHaveTextContent(
            "Campus Pau dos Ferros"
        );
    });

    test("deve listar todas as opções ao abrir o select e atualizar o valor do formulário ao selecionar", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(<FormSelectWrapper onSubmit={onSubmit} />);

        const trigger = screen.getByRole("combobox", { name: "Campus" });
        await user.click(trigger);

        for (const option of options) {
            expect(
                await screen.findByRole("option", { name: option.label })
            ).toBeInTheDocument();
        }

        await user.click(screen.getByRole("option", { name: "Campus Mossoró" }));

        expect(trigger).toHaveTextContent("Campus Mossoró");

        await user.click(screen.getByRole("button", { name: "Enviar" }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith({ campus_id: "campus-mo" });
    });

    test("deve desabilitar o select quando disabled for true", async () => {
        const user = userEvent.setup();
        render(<FormSelectWrapper disabled />);

        const trigger = screen.getByRole("combobox");
        expect(trigger).toBeDisabled();

        await user.click(trigger);
        expect(screen.queryByRole("option")).not.toBeInTheDocument();
    });

    test("deve exibir a mensagem de erro e marcar aria-invalid quando houver erro no campo", async () => {
        const user = userEvent.setup();

        render(
            <FormSelectWrapper errorMessage="Selecione um campus obrigatório" />
        );

        await user.click(screen.getByRole("button", { name: "Enviar" }));

        expect(
            await screen.findByText("Selecione um campus obrigatório")
        ).toBeInTheDocument();
        expect(screen.getByRole("combobox")).toHaveAttribute("aria-invalid", "true");
    });

    test("deve renderizar o children dentro do dropdown quando fornecido", async () => {
        const user = userEvent.setup();

        render(
            <FormSelectWrapper>
                <div data-testid="custom-footer">Role para carregar mais</div>
            </FormSelectWrapper>
        );

        await user.click(screen.getByRole("combobox", { name: "Campus" }));

        expect(await screen.findByTestId("custom-footer")).toBeInTheDocument();
        expect(screen.getByText("Role para carregar mais")).toBeInTheDocument();
    });

    test("deve lidar corretamente quando a lista de opções estiver vazia", async () => {
        const user = userEvent.setup();

        render(<FormSelectWrapper selectOptions={[]} />);

        await user.click(screen.getByRole("combobox", { name: "Campus" }));

        expect(screen.queryByRole("option")).not.toBeInTheDocument();
    });
});
