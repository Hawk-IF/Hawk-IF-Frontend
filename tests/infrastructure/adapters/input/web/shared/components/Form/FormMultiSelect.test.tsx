import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi, beforeEach, beforeAll } from "vitest";
import { useForm } from "react-hook-form";
import { Building2 } from "lucide-react";

import FormMultiSelect from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormMultiSelect";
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

beforeAll(() => {
    if (!globalThis.ResizeObserver) {
        globalThis.ResizeObserver = class ResizeObserver {
            observe() { }
            unobserve() { }
            disconnect() { }
        };
    }

    if (!Element.prototype.scrollIntoView) {
        Element.prototype.scrollIntoView = vi.fn();
    }
});

type FormValues = {
    campus_ids: string[];
};

const options = [
    { label: "Campus Pau dos Ferros", value: "campus-pf" },
    { label: "Campus Mossoró", value: "campus-mo" },
    { label: "Campus Natal", value: "campus-na" },
];

type FormMultiSelectWrapperProps = {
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

function FormMultiSelectWrapper({
    defaultValues = { campus_ids: [] },
    selectOptions = options,
    disabled = false,
    withIcon = false,
    errorMessage,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
    onSubmit = vi.fn(),
}: FormMultiSelectWrapperProps) {
    const { control, setError, handleSubmit } = useForm<FormValues>({
        defaultValues,
        mode: "onSubmit",
    });

    const handleFormSubmit = (data: FormValues) => {
        if (errorMessage) {
            setError("campus_ids", { type: "manual", message: errorMessage });
            return;
        }
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)}>
            <FormMultiSelect
                control={control}
                name="campus_ids"
                label="Campus"
                placeholder="Selecione um ou mais campus"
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

describe("FormMultiSelect", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve renderizar o label e o placeholder corretamente", () => {
        render(<FormMultiSelectWrapper />);

        expect(screen.getByLabelText("Campus")).toBeInTheDocument();
        expect(
            screen.getByText("Selecione um ou mais campus")
        ).toBeInTheDocument();
    });

    test("deve exibir a contagem inicial quando defaultValues for informado", () => {
        render(
            <FormMultiSelectWrapper
                defaultValues={{ campus_ids: ["campus-pf", "campus-na"] }}
            />
        );

        const trigger = screen.getByRole("button", { name: "Campus" });
        expect(trigger).toHaveTextContent("2 selecionado(s)");
        expect(trigger).toHaveTextContent("2");
    });

    test("deve permitir selecionar e desmarcar múltiplas opções e enviar os valores selecionados", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(<FormMultiSelectWrapper onSubmit={onSubmit} />);

        const trigger = screen.getByRole("button", { name: "Campus" });
        await user.click(trigger);

        for (const option of options) {
            expect(
                await screen.findByRole("option", { name: option.label })
            ).toBeInTheDocument();
        }

        const pfOption = screen.getByRole("option", {
            name: "Campus Pau dos Ferros",
        });
        const moOption = screen.getByRole("option", {
            name: "Campus Mossoró",
        });

        await user.click(pfOption);
        await user.click(moOption);

        expect(trigger).toHaveTextContent("2 selecionado(s)");
        expect(pfOption).toHaveAttribute("data-checked", "true");
        expect(moOption).toHaveAttribute("data-checked", "true");

        await user.click(pfOption);
        expect(trigger).toHaveTextContent("1 selecionado(s)");
        expect(pfOption).toHaveAttribute("data-checked", "false");

        await user.click(screen.getByRole("button", { name: "Enviar" }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith({ campus_ids: ["campus-mo"] });
    });

    test("deve limpar todas as seleções ao clicar em 'Limpar seleções'", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(
            <FormMultiSelectWrapper
                defaultValues={{ campus_ids: ["campus-pf", "campus-mo"] }}
                onSubmit={onSubmit}
            />
        );

        const trigger = screen.getByRole("button", { name: "Campus" });
        await user.click(trigger);

        const clearButton = await screen.findByRole("button", {
            name: "Limpar seleções",
        });
        await user.click(clearButton);

        expect(trigger).toHaveTextContent("Selecione um ou mais campus");
        expect(
            screen.queryByRole("button", { name: "Limpar seleções" })
        ).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Enviar" }));
        expect(onSubmit).toHaveBeenCalledWith({ campus_ids: [] });
    });

    test("deve desabilitar o botão quando disabled for true", async () => {
        const user = userEvent.setup();
        render(<FormMultiSelectWrapper disabled />);

        const trigger = screen.getByRole("button", { name: "Campus" });
        expect(trigger).toBeDisabled();

        await user.click(trigger);
        expect(screen.queryByRole("option")).not.toBeInTheDocument();
    });

    test("deve exibir a mensagem de erro e marcar aria-invalid quando houver erro no campo", async () => {
        const user = userEvent.setup();

        render(
            <FormMultiSelectWrapper errorMessage="Selecione ao menos um campus" />
        );

        await user.click(screen.getByRole("button", { name: "Enviar" }));

        expect(
            await screen.findByText("Selecione ao menos um campus")
        ).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Campus" })).toHaveAttribute(
            "aria-invalid",
            "true"
        );
    });

    test("deve renderizar o InfiniteScrollTrigger e repassar os parâmetros ao useInfiniteScroll quando hasNextPage for true", async () => {
        const user = userEvent.setup();
        const onLoadMore = vi.fn();

        render(
            <FormMultiSelectWrapper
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

        await user.click(screen.getByRole("button", { name: /Campus/i }));

        expect(
            await screen.findByTestId("infinite-scroll-trigger")
        ).toBeInTheDocument();
        expect(screen.getByText("Carregando mais...")).toBeInTheDocument();
    });

    test("deve exibir mensagem de estado vazio quando a lista de opções estiver vazia", async () => {
        const user = userEvent.setup();

        render(<FormMultiSelectWrapper selectOptions={[]} />);

        await user.click(screen.getByRole("button", { name: /Campus/i }));

        expect(screen.queryByRole("option")).not.toBeInTheDocument();
        expect(
            await screen.findByText("Nenhuma opção encontrada")
        ).toBeInTheDocument();
    });
});