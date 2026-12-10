import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import UserProfile from "@web/shared/components/SideBar/UserProfile";

import { useUser } from "@web/shared/contexts/UserContext";
import { useAuth } from "@web/shared/contexts/AuthContext";

import Group from "@domain/entities/access/GroupEntity";
import { GroupsTypesEnumMapper } from "@web/shared/utils/mappers/GroupsTypesEnumMapper";
import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";

// Mocks
vi.mock("@web/shared/contexts/UserContext", () => ({
    useUser: vi.fn(),
}));

vi.mock("@web/shared/contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

const mockedUseUser = vi.mocked(useUser);
const mockedUseAuth = vi.mocked(useAuth);

// Fixtures
const createGroup = (name: GroupsTypes) =>
    Group.reconstruct(undefined, name);

const user = {
    name: "PK Silva Oliveira",
    photo_url: "https://example.com/photo.png",
    email: {
        value: "pk@example.com",
    },
};

const groups = [
    createGroup(GroupsTypes.TEACHER),
    createGroup(GroupsTypes.STUDENT),
];

const mutateLogout = vi.fn();

function renderUserProfile(isPending = false) {
    mockedUseUser.mockReturnValue({
        user,
        groups,
    } as ReturnType<typeof useUser>);

    mockedUseAuth.mockReturnValue({
        logout: {
            mutate: mutateLogout,
            isPending,
        },
    } as unknown as ReturnType<typeof useAuth>);

    return render(<UserProfile />);
}

describe("UserProfile", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve renderizar os dados básicos do usuário", async () => {
        renderUserProfile();

        expect(screen.getByText("PK Silva")).toBeInTheDocument();
        expect(screen.queryByText("Oliveira")).not.toBeInTheDocument();

        const expectedGroups = GroupsTypesEnumMapper
            .mapList([GroupsTypes.TEACHER, GroupsTypes.STUDENT])?.join(" • ") ?? "";

        expect(screen.getByText(expectedGroups)).toBeInTheDocument();
    });

    test("deve exibir nome completo e email ao abrir o menu", async () => {
        const userEventInstance = userEvent.setup();

        renderUserProfile();

        await userEventInstance.click(screen.getByRole("button"));

        expect(screen.getByText(user.name)).toBeInTheDocument();
        expect(screen.getByText(user.email.value)).toBeInTheDocument();
    });

    test("deve executar logout ao clicar em Sair", async () => {
        const userEventInstance = userEvent.setup();

        renderUserProfile();

        await userEventInstance.click(screen.getByRole("button"));

        await userEventInstance.click(
            screen.getByRole("menuitem", { name: "Sair" })
        );

        expect(mutateLogout).toHaveBeenCalledOnce();
    });

    test("deve exibir Saindo enquanto o logout estiver pendente", async () => {
        const userEventInstance = userEvent.setup();

        renderUserProfile(true);

        await userEventInstance.click(screen.getByRole("button"));

        expect(screen.getByText("Saindo...")).toBeInTheDocument();
    });
});
