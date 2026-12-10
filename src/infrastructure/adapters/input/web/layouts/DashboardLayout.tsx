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
  const { isMobile } = useSidebar();

  return (
    <SidebarInset className="p-6">
      {isMobile && (
        <SideBarMenuButton className="fixed bg-sidebar hover:bg-sidebar/90 hover:scale-102 transition-all p-1.5" />
      )}

      <main className={isMobile ? "mt-10" : ""}>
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
      className="min-h-screen w-full bg-[#F8FAFC]"
    >
      <SideBar />
      <DashboardContent />
    </SidebarProvider>
  );
};

export default DashboardLayout;
