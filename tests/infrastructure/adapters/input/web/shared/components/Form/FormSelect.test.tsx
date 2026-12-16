import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { useForm } from "react-hook-form";
import { Building2 } from "lucide-react";

import FormSelect from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormSelect";
import { useInfiniteScroll } from "@web/shared/hooks/useInfiniteScroll";

vi.mock("@web/shared/hooks/useInfiniteScroll", () => ({
    useInfiniteScroll: vi.fn(() => ({
        sentinelRef: { current: null },
    })),
}));

vi.mock("@web/shared/components/InfiniteScrollTrigger", () => ({
    default: ({ isFetchingNextPage }: { isFetchingNextPage?: boolean }) => (
        <div data-testid="infinite-scroll-trigger">
            {isFetchingNextPage ? "Carregando mais..." : "Trigger"}
        </div>
    ),
}));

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
    hasNextPage?: boolean;
    isFetchingNextPage?: boolean;
    onLoadMore?: () => void;
    onSubmit?: (data: FormValues) => void;
};

function FormSelectWrapper({
    defaultValues = { campus_id: "" },
    selectOptions = options,
    disabled = false,
    withIcon = false,
    errorMessage,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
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
                hasNextPage={hasNextPage}
                isFetchingNextPage={isFetchingNextPage}
                onLoadMore={onLoadMore}
            />
            <button type="submit">Enviar</button>
        </form>
    );
}

describe("FormSelect", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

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

    test("deve renderizar o InfiniteScrollTrigger e repassar os parâmetros ao useInfiniteScroll quando hasNextPage for true", async () => {
        const user = userEvent.setup();
        const onLoadMore = vi.fn();

        render(
            <FormSelectWrapper
                hasNextPage={true}
                isFetchingNextPage={true}
                onLoadMore={onLoadMore}
            />
        );

        expect(useInfiniteScroll).toHaveBeenCalledWith({
            hasNextPage: true,
            isFetchingNextPage: true,
            onLoadMore,
        });

        await user.click(screen.getByRole("combobox", { name: "Campus" }));

        expect(
            await screen.findByTestId("infinite-scroll-trigger")
        ).toBeInTheDocument();
        expect(screen.getByText("Carregando mais...")).toBeInTheDocument();
    });

    test("não deve renderizar o InfiniteScrollTrigger quando hasNextPage for false ou omitido", async () => {
        const user = userEvent.setup();

        render(<FormSelectWrapper hasNextPage={false} />);

        await user.click(screen.getByRole("combobox", { name: "Campus" }));

        expect(
            screen.queryByTestId("infinite-scroll-trigger")
        ).not.toBeInTheDocument();
    });

    test("deve exibir mensagem de estado vazio quando a lista de opções estiver vazia", async () => {
        const user = userEvent.setup();

        render(<FormSelectWrapper selectOptions={[]} />);

        await user.click(screen.getByRole("combobox", { name: "Campus" }));

        expect(screen.queryByRole("option")).not.toBeInTheDocument();
        expect(
            await screen.findByText("Nenhuma opção disponível")
        ).toBeInTheDocument();
    });
});