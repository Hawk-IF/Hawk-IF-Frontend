import Logo from "../Logo";
import { useRoutes } from "@web/shared/contexts/RoutesContext";
import { useLocation, Link } from "react-router";
import Can from "../Can";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarRail,
} from "@web/shared/components/ui/sidebar";
import SideBarMenuButton from "./SideBarMenuButton";
import { useSidebar } from "@web/shared/components/ui/sidebar";
import UserProfile from "./UserProfile";

export default function SideBar() {
  const { sidebarRoutes } = useRoutes();
  const { pathname } = useLocation();
  const { setOpenMobile, isMobile } = useSidebar();

  return (
    <Sidebar
      side="left"
      variant="sidebar"
      collapsible={isMobile ? "offcanvas" : "icon"}
      className="overflow-hidden shadow-[4px_0_15px_-3px_rgba(0,0,0,0.2)] border-none"
    >
      <SidebarHeader className="pt-5 px-5">
        <div className="flex flex-col gap-2">
          {!isMobile && <SideBarMenuButton className="self-end" />}
          <div className="flex items-center gap-5 group-data-[collapsible=icon]:hidden">
            <Logo className="size-[clamp(4rem,4vw,6rem)]! rounded-2xl overflow-hidden " />
            <h1 className="lg:text-3xl md:text-2xl text-3xl font-bold ">
              Hawk IF
            </h1>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="py-5 px-5">
        <SidebarMenu className="flex flex-col group-data-[collapsible=icon]:items-center gap-5">
          {sidebarRoutes.map((route) => {
            const Icon = route.nav!.icon;
            const label = route.nav!.label;

            return (
              <Can
                key={route.id}
                allowList={route.allowList}
                blockList={route.blockList}
              >
                <SidebarMenuItem
                  className={`
                                    rounded-xl
                                `}
                >
                  <SidebarMenuButton
                    asChild
                    isActive={route.path === pathname}
                    className="h-auto! px-4 py-3 group-data-[collapsible=icon]:p-0!"
                  >
                    <Link
                      to={route.path}
                      onClick={() => setOpenMobile(false)}
                      className="flex items-center group-data-[collapsible=icon]:justify-center gap-4"
                    >
                      <Icon className="size-6!" />
                      <span className="lg:text-[1.1rem] md:text-sm text-[1.1rem] group-data-[collapsible=icon]:hidden">
                        {label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </Can>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="pb-5 px-5">
        <UserProfile />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
