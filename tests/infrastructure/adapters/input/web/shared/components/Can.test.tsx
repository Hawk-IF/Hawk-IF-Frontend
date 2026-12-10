import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

import Can from "@web/shared/components/Can";
import { useUser } from "@web/shared/contexts/UserContext";
import Group from "@domain/entities/access/GroupEntity";
import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";

// Mock
vi.mock("@web/shared/contexts/UserContext", () => ({
    useUser: vi.fn(),
}));

const mockedUseUser = vi.mocked(useUser);

// Helpers
const createGroup = (name: GroupsTypes) =>
    Group.reconstruct(undefined, name);

describe("Can", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve renderizar children quando o usuário possuir acesso", () => {
        mockedUseUser.mockReturnValue({
            groups: [createGroup(GroupsTypes.COORDINATOR)],
        } as ReturnType<typeof useUser>);

        render(
            <Can allowList={[GroupsTypes.COORDINATOR]}>
                <span>Conteúdo protegido</span>
            </Can>
        );

        expect(screen.getByText("Conteúdo protegido")).toBeInTheDocument();
    });

    test("deve renderizar fallback quando o usuário não possuir acesso", () => {
        mockedUseUser.mockReturnValue({
            groups: [createGroup(GroupsTypes.STUDENT)],
        } as ReturnType<typeof useUser>);

        render(
            <Can allowList={[GroupsTypes.COORDINATOR]} fallback={<span>Acesso negado</span>}>
                <span>Conteúdo protegido</span>
            </Can>
        );

        expect(screen.getByText("Acesso negado")).toBeInTheDocument();
        expect(screen.queryByText("Conteúdo protegido")).not.toBeInTheDocument();
    });

    test("deve retornar null quando o usuário não possuir acesso e não houver fallback", () => {
        mockedUseUser.mockReturnValue({
            groups: [createGroup(GroupsTypes.STUDENT)],
        } as ReturnType<typeof useUser>);

        const { container } = render(
            <Can allowList={[GroupsTypes.COORDINATOR]}>
                <span>Conteúdo protegido</span>
            </Can>
        );

        expect(container).toBeEmptyDOMElement();
    });

    test("não deve renderizar children quando o grupo estiver na blockList", () => {
        mockedUseUser.mockReturnValue({
            groups: [createGroup(GroupsTypes.STUDENT)],
        } as ReturnType<typeof useUser>);

        render(
            <Can blockList={[GroupsTypes.STUDENT]} fallback={<span>Acesso bloqueado</span>}>
                <span>Conteúdo protegido</span>
            </Can>
        );

        expect(screen.getByText("Acesso bloqueado")).toBeInTheDocument();
        expect(screen.queryByText("Conteúdo protegido")).not.toBeInTheDocument();
    });
});
