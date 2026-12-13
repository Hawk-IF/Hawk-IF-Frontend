import { useMemo } from "react";
import { Link } from "react-router";

import { Check, Plus, Zap, ChevronRight, SquarePen } from "lucide-react";

import { useRoutes } from "@web/shared/contexts/RoutesContext";
import { useLocalStorage } from "@web/shared/contexts/LocalStorageContext";

import { Button } from "@web/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@web/shared/components/ui/card";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@web/shared/components/ui/command";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@web/shared/components/ui/popover";

const MAX_QUICK_ACCESS = 4;

export default function QuickAccess() {
  const { quickAccessRoutes } = useRoutes();
  const { quickAccessIds, setQuickAccessIds } = useLocalStorage();

  const selectedRoutes = useMemo(
    () =>
      Array.from({ length: MAX_QUICK_ACCESS }, (_, index) => {
        const id = quickAccessIds[index];

        return quickAccessRoutes.find((route) => route.id === id);
      }),
    [quickAccessIds, quickAccessRoutes],
  );

  function handleSelect(index: number, routeId: string) {
    setQuickAccessIds((previous) => {
      const next = Array.from(
        { length: MAX_QUICK_ACCESS },
        (_, i) => previous[i] ?? null,
      );

      const previousIndex = next.indexOf(routeId);

      if (previousIndex !== -1) {
        next[previousIndex] = next[index];
      }

      next[index] = routeId;

      return next;
    });
  }

  return (
    <Card className="2xl:w-1/2 w-full rounded-2xl bg-white ring-slate-200 shadow-md py-7 flex flex-col gap-6">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold flex gap-2 items-center">
          <Zap className="size-7" /> Acessos rápidos
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid lg:grid-cols-2 gap-3">
          {selectedRoutes.map((route, index) => {
            const Icon = route?.icon;

            return (
              <Popover key={index}>
                <div className="relative">
                  {route && Icon ? (
                    <Link
                      to={route.path}
                      className="
                                                group
                                                flex min-h-20 items-center justify-between gap-4
                                                rounded-2xl
                                                border border-slate-200
                                                bg-slate-50
                                                px-5 py-3
                                                transition-all duration-200
                                                hover:border-emerald-300
                                                hover:bg-emerald-50/70
                                                hover:shadow-sm
                                        "
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div
                          className="
                                                    shrink-0 rounded-xl
                                                    bg-emerald-100/70 p-2.5
                                                    transition-colors duration-200
                                                    group-hover:bg-emerald-100
                                                "
                        >
                          <Icon className="size-6 text-emerald-800" />
                        </div>

                        <span
                          className="
                                                    truncate 2xl:text-sm sm:text-base text-sm font-semibold
                                                    text-slate-800
                                                    transition-colors
                                                    group-hover:text-emerald-900
                                                "
                        >
                          {route.label}
                        </span>
                      </div>

                      <ChevronRight
                        className="
                                                size-6 shrink-0 text-slate-400
                                                transition-all duration-200
                                                group-hover:translate-x-1
                                                group-hover:text-emerald-700
                                                mr-5
                                            "
                      />
                    </Link>
                  ) : null}

                  <PopoverTrigger asChild>
                    <Button
                      variant="ghost"
                      size={route ? "icon" : "default"}
                      aria-label={route ? "Editar atalho" : "Adicionar atalho"}
                      className={
                        route
                          ? `
                                                        absolute
                                                        right-2
                                                        top-2
                                                        size-7 rounded-lg
                                                        text-slate-400
                                                        opacity-100
                                                        transition-colors
                                                        hover:bg-emerald-100
                                                        hover:text-emerald-800
                                                        cursor-pointer
                                                    `
                          : `
                                                        h-20 w-full
                                                        flex-col gap-2
                                                        rounded-2xl
                                                        border border-dashed border-slate-300
                                                        bg-white
                                                        text-slate-500
                                                        transition-all duration-200
                                                        hover:border-emerald-400
                                                        hover:bg-emerald-50/50
                                                        hover:text-emerald-800
                                                        cursor-pointer
                                                `
                      }
                    >
                      {!route ? (
                        <>
                          <Plus className="size-5" />
                          <span className="text-xs font-medium">
                            Adicionar atalho
                          </span>
                        </>
                      ) : (
                        <SquarePen className="size-4" />
                      )}
                    </Button>
                  </PopoverTrigger>
                </div>

                <PopoverContent
                  className="
                                        w-72 p-1.5
                                        rounded-xl
                                        ring-slate-200
                                        bg-white
                                        shadow-lg shadow-slate-900/10
                                    "
                  align="center"
                  sideOffset={8}
                >
                  <Command
                    className="
                                            rounded-lg
                                            border-none
                                            bg-white
                                            text-slate-700
                                            shadow-none space-y-4
                                        "
                    loop
                  >
                    <CommandInput
                      placeholder="Buscar atalho..."
                      className="
                                                h-10
                                                border-none
                                                text-sm
                                                placeholder:text-slate-400
                                                focus-visible:ring-0!
                                            "
                    />

                    <CommandList
                      className="
                                            max-h-60
                                            overflow-y-auto
                                            overscroll-contain
                                            p-1
                                        "
                    >
                      <CommandEmpty
                        className="
                                                py-6
                                                text-center
                                                text-sm
                                                text-slate-400
                                            "
                      >
                        Nenhum atalho encontrado.
                      </CommandEmpty>

                      <CommandGroup
                        heading="Acessos disponíveis"
                        className="
                                                    text-xs
                                                    font-semibold
                                                    text-slate-400
                                                    **:[[cmdk-group-heading]]:p-2
                                            "
                      >
                        {quickAccessRoutes.map((item) => {
                          const ItemIcon = item.icon;

                          const isSelected = quickAccessIds[index] === item.id;

                          return (
                            <CommandItem
                              key={item.id}
                              value={item.label}
                              onSelect={() => handleSelect(index, item.id)}
                              className="
                                                                flex
                                                                cursor-pointer
                                                                items-center
                                                                gap-2
                                                                rounded-lg
                                                                px-2.5
                                                                py-2.5
                                                                text-sm
                                                                font-medium
                                                                text-slate-600

                                                                aria-selected:bg-emerald-50
                                                                aria-selected:text-emerald-900

                                                                data-[selected=true]:bg-emerald-50
                                                                data-[selected=true]:text-emerald-900

                                                                [&_svg]:shrink-0

                                                                transition-colors
                                                            "
                            >
                              <ItemIcon
                                className="
                                                                size-4
                                                                text-emerald-700
                                                            "
                              />

                              <span className="flex-1 truncate">
                                {item.label}
                              </span>

                              {isSelected && (
                                <Check
                                  className="
                                                                    size-4
                                                                    text-emerald-700
                                                                "
                                />
                              )}
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
