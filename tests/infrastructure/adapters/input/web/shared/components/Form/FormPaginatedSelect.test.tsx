import type { ComponentProps, ReactNode } from "react";
import { act, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import FormPaginatedSelect from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormPaginatedSelect";
import FormSelect from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormSelect";

vi.mock("@web/shared/components/Form/FormSelect", () => ({
    default: vi.fn(
        ({
            options,
            children,
        }: {
            options: readonly unknown[];
            children?: ReactNode;
        }) => (
            <div data-testid="form-select" data-options-count={options.length}>
                {children}
            </div>
        )
    ),
}));

class MockIntersectionObserver {
    static instances: MockIntersectionObserver[] = [];

    callback: IntersectionObserverCallback;
    options?: IntersectionObserverInit;

    observe = vi.fn();
    disconnect = vi.fn();
    unobserve = vi.fn();
    takeRecords = vi.fn(() => []);

    constructor(
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit
    ) {
        this.callback = callback;
        this.options = options;
        MockIntersectionObserver.instances.push(this);
    }

    trigger(isIntersecting: boolean) {
        act(() => {
            this.callback(
                [{ isIntersecting } as IntersectionObserverEntry],
                this as unknown as IntersectionObserver
            );
        });
    }
}

const lastObserver = () =>
    MockIntersectionObserver.instances[
    MockIntersectionObserver.instances.length - 1
    ];

type FormValues = { category: string };

type HarnessProps = Partial<
    ComponentProps<typeof FormPaginatedSelect<FormValues>>
>;

const options = [
    { value: "1", label: "Opção 1" },
    { value: "2", label: "Opção 2" },
];

function Harness(props: HarnessProps) {
    const { control } = useForm<FormValues>({
        defaultValues: { category: "" },
    });

    return (
        <FormPaginatedSelect<FormValues>
            name="category"
            label="Categoria"
            placeholder="Selecione uma categoria"
            control={control}
            options={options}
            {...props}
        />
    );
}

describe("FormPaginatedSelect", () => {
    beforeEach(() => {
        MockIntersectionObserver.instances = [];
        vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.clearAllMocks();
    });

    describe("renderização", () => {
        test("repassa as props e as options para o FormSelect", () => {
            render(<Harness />);

            const receivedProps = vi.mocked(FormSelect).mock.calls[0][0];

            expect(receivedProps).toMatchObject({
                name: "category",
                label: "Categoria",
                options,
            });
            expect(screen.getByTestId("form-select")).toHaveAttribute(
                "data-options-count",
                "2"
            );
        });

        test("não renderiza o sentinel quando hasNextPage é false", () => {
            render(<Harness hasNextPage={false} />);

            expect(
                screen.queryByText("Role para carregar mais")
            ).not.toBeInTheDocument();
            expect(
                screen.queryByText("Carregando mais...")
            ).not.toBeInTheDocument();
        });

        test("não renderiza o sentinel por padrão (hasNextPage omitido)", () => {
            render(<Harness />);

            expect(
                screen.queryByText("Role para carregar mais")
            ).not.toBeInTheDocument();
        });

        test("mostra 'Role para carregar mais' quando há próxima página", () => {
            render(<Harness hasNextPage />);

            expect(
                screen.getByText("Role para carregar mais")
            ).toBeInTheDocument();
            expect(
                screen.queryByText("Carregando mais...")
            ).not.toBeInTheDocument();
        });

        test("mostra 'Carregando mais...' enquanto busca a próxima página", () => {
            render(<Harness hasNextPage isFetchingNextPage />);

            expect(screen.getByText("Carregando mais...")).toBeInTheDocument();
            expect(
                screen.queryByText("Role para carregar mais")
            ).not.toBeInTheDocument();
        });
    });

    describe("IntersectionObserver", () => {
        test("cria o observer e observa o sentinel com threshold 0.1", () => {
            render(<Harness hasNextPage onLoadMore={vi.fn()} />);

            expect(MockIntersectionObserver.instances).toHaveLength(1);

            const observer = lastObserver();
            expect(observer.options).toEqual({ root: null, threshold: 0.1 });
            expect(observer.observe).toHaveBeenCalledTimes(1);
            expect(observer.observe).toHaveBeenCalledWith(
                screen.getByText("Role para carregar mais").parentElement
            );
        });

        test("chama onLoadMore quando o sentinel entra na viewport", () => {
            const onLoadMore = vi.fn();
            render(<Harness hasNextPage onLoadMore={onLoadMore} />);

            lastObserver().trigger(true);

            expect(onLoadMore).toHaveBeenCalledTimes(1);
        });

        test("não chama onLoadMore quando o sentinel não está visível", () => {
            const onLoadMore = vi.fn();
            render(<Harness hasNextPage onLoadMore={onLoadMore} />);

            lastObserver().trigger(false);

            expect(onLoadMore).not.toHaveBeenCalled();
        });

        test("não cria observer quando hasNextPage é false", () => {
            render(<Harness hasNextPage={false} onLoadMore={vi.fn()} />);

            expect(MockIntersectionObserver.instances).toHaveLength(0);
        });

        test("não cria observer enquanto isFetchingNextPage é true", () => {
            render(
                <Harness hasNextPage isFetchingNextPage onLoadMore={vi.fn()} />
            );

            expect(MockIntersectionObserver.instances).toHaveLength(0);
        });

        test("não cria observer quando onLoadMore não é informado", () => {
            render(<Harness hasNextPage />);

            expect(MockIntersectionObserver.instances).toHaveLength(0);
        });

        test("desconecta o observer ao desmontar", () => {
            const { unmount } = render(
                <Harness hasNextPage onLoadMore={vi.fn()} />
            );

            const observer = lastObserver();
            unmount();

            expect(observer.disconnect).toHaveBeenCalledTimes(1);
        });

        test("desconecta o observer quando o fetch começa", () => {
            const onLoadMore = vi.fn();
            const { rerender } = render(
                <Harness hasNextPage onLoadMore={onLoadMore} />
            );

            const observer = lastObserver();

            rerender(
                <Harness
                    hasNextPage
                    isFetchingNextPage
                    onLoadMore={onLoadMore}
                />
            );

            expect(observer.disconnect).toHaveBeenCalledTimes(1);
            expect(MockIntersectionObserver.instances).toHaveLength(1);
        });

        test("recria o observer quando options.length muda", () => {
            const onLoadMore = vi.fn();
            const { rerender } = render(
                <Harness hasNextPage onLoadMore={onLoadMore} />
            );

            const first = lastObserver();

            rerender(
                <Harness
                    options={[...options, { value: "3", label: "Opção 3" }]}
                    hasNextPage
                    onLoadMore={onLoadMore}
                />
            );

            expect(first.disconnect).toHaveBeenCalledTimes(1);
            expect(MockIntersectionObserver.instances).toHaveLength(2);
            expect(lastObserver().observe).toHaveBeenCalledTimes(1);
        });

        test("remove o sentinel e o observer quando acabam as páginas", () => {
            const onLoadMore = vi.fn();
            const { rerender } = render(
                <Harness hasNextPage onLoadMore={onLoadMore} />
            );

            const observer = lastObserver();

            rerender(<Harness hasNextPage={false} onLoadMore={onLoadMore} />);

            expect(observer.disconnect).toHaveBeenCalled();
            expect(
                screen.queryByText("Role para carregar mais")
            ).not.toBeInTheDocument();
        });
    });
});