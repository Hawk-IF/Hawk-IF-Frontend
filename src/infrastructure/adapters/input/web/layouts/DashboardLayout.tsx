import { Outlet } from "react-router";
import SideBar from "@web/shared/components/SideBar/SideBar";
import SideBarMenuButton from "../shared/components/SideBar/SideBarMenuButton";
import Breadcrumb from "@web/shared/components/Breadcrumb";
import {
  SidebarProvider,
  SidebarInset,
  useSidebar,
} from "@web/shared/components/ui/sidebar";

const DashboardContent = () => {
  const { isMobile, openMobile } = useSidebar();

  return (
    <SidebarInset className="p-10 overflow-x-auto">
      {isMobile && !openMobile && (
        <SideBarMenuButton className="fixed bg-sidebar hover:bg-sidebar/90 hover:scale-102 transition-all p-1.5" />
      )}

      <main className={`flex flex-col gap-7 ${isMobile ? "mt-15" : "mt-5"}`}>
        <Breadcrumb />

        <Outlet />
      </main>
    </SidebarInset>
  );
};

const DashboardLayout = () => {
  return (
    <SidebarProvider
      defaultOpen
      style={
        {
          "--sidebar-width": "clamp(15rem, 22vw, 22rem)",
          "--sidebar-width-icon": "4rem",
          "--sidebar-width-mobile": "min(20rem, 85vw)",
        } as React.CSSProperties
      }
      className="min-h-screen w-full bg-slate-50"
    >
      <SideBar />
      <DashboardContent />
    </SidebarProvider>
  );
};

export default DashboardLayout;
