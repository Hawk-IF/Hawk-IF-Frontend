import { Button } from "@web/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@web/shared/components/ui/dropdown-menu";

import { ChevronRight, LogOut, UserRound } from "lucide-react";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@web/shared/components/ui/avatar";

import { useUser } from "@web/shared/contexts/UserContext";
import { useAuth } from "@web/shared/contexts/AuthContext";
import { useBoolean } from "usehooks-ts";
import { GroupsTypesEnumMapper } from "@web/shared/utils/mappers/GroupsTypesEnumMapper";

export default function UserProfile() {
  const { user, groups } = useUser();
  const { logout } = useAuth();
  const { value, toggle } = useBoolean();

  return (
    <DropdownMenu open={value} onOpenChange={toggle}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="
                    h-auto! w-full group-data-[collapsible=icon]:aspect-square group-data-[collapsible=icon]:max-w-10
                    bg-white hover:bg-gray-100 
                    flex justify-start items-center gap-3 
                    px-4 py-2 group-data-[collapsible=icon]:p-0
                    rounded-xl!
                    cursor-pointer transition-all hover:scale-101
                "
        >
          <Avatar className="h-full w-auto aspect-square">
            <AvatarImage
              src={user?.photo_url ?? ""}
              alt="Foto do usuário"
              className=""
            />
            <AvatarFallback className="bg-linear-to-br from-emerald-800 via-emerald-500 to-emerald-600">
              {user?.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col text-left group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-bold text-neutral-900">
              {user?.name
                ? user.name.trim().split(/\s+/).slice(0, 2).join(" ")
                : "Usuário..."}
            </span>
            <span className="mt-1 text-xs font-normal text-neutral-500">
              {GroupsTypesEnumMapper.mapList(groups)?.join(" • ") ?? ""}
            </span>
          </div>

          <ChevronRight
            className={`ml-auto size-5 text-black transition-all ${value && "rotate-90"} group-data-[collapsible=icon]:hidden`}
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="ml-5 w-64 rounded-xl border border-neutral-200 bg-gray-50 p-2 shadow-lg"
      >
        <DropdownMenuLabel className="px-3 py-2.5">
          <p className="text-sm font-semibold text-neutral-900">
            {user?.name ?? "Usuário..."}
          </p>

          <p className="mt-1 text-xs font-normal text-neutral-500">
            {user?.email?.value ?? ""}
          </p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="mx-1 my-1 bg-neutral-100" />

        <DropdownMenuItem className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-neutral-700 outline-none transition-colors focus:bg-emerald-50 focus:text-emerald-800">
          <UserRound className="size-4 text-neutral-500" />
          <span>Meu perfil</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="mx-1 my-1 bg-neutral-100" />

        <DropdownMenuItem
          className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-destructive outline-none transition-colors focus:bg-red-50 text-red-600"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
        >
          <LogOut className="size-4" />
          <span>{logout.isPending ? "Saindo..." : "Sair"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
