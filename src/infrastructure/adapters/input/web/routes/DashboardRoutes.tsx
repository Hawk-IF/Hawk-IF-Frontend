import { Routes, Route, Navigate } from "react-router";

// Layouts
import DashboardLayout from "@web/layouts/DashboardLayout";
import OrganizationLayout from "../layouts/OrganizationLayout";

// Pages
import NotFoundPage from "@web/pages/NotFoundPage";
import HomePage from "@web/pages/dashboard/HomePage";
import OrganizationPage from "@web/pages/dashboard/OrganizationPage";

// Devices
import ListDevicesPage from "@web/pages/dashboard/devices/ListDevicesPage";
import CreateDevicePage from "@web/pages/dashboard/devices/CreateDevicePage";
import DetailDevicePage from "@web/pages/dashboard/devices/DetailDevicePage";
import UpdateDevicePage from "@web/pages/dashboard/devices/UpdateDevicePage";

// Rooms
import ListRoomsPage from "@web/pages/dashboard/rooms/ListRoomsPage";
import CreateRoomPage from "@web/pages/dashboard/rooms/CreateRoomPage";
import DetailRoomPage from "@web/pages/dashboard/rooms/DetailRoomPage";
import UpdateRoomPage from "@web/pages/dashboard/rooms/UpdateRoomPage";

// Floors
import ListFloorsPage from "@web/pages/dashboard/floors/ListFloorsPage";
import CreateFloorPage from "@web/pages/dashboard/floors/CreateFloorPage";
import DetailFloorPage from "@web/pages/dashboard/floors/DetailFloorPage";
import UpdateFloorPage from "@web/pages/dashboard/floors/UpdateFloorPage";

// Sections
import ListSectionsPage from "@web/pages/dashboard/sections/ListSectionsPage";
import CreateSectionPage from "@web/pages/dashboard/sections/CreateSectionPage";
import DetailSectionPage from "@web/pages/dashboard/sections/DetailSectionPage";
import UpdateSectionPage from "@web/pages/dashboard/sections/UpdateSectionPage";

// Campuses
import ListCampusesPage from "@web/pages/dashboard/campuses/ListCampusesPage";
import CreateCampusPage from "@web/pages/dashboard/campuses/CreateCampusPage";
import DetailCampusPage from "@web/pages/dashboard/campuses/DetailCampusPage";
import UpdateCampusPage from "@web/pages/dashboard/campuses/UpdateCampusPage";

// Hooks
import { useRoutes } from "@web/shared/contexts/RoutesContext";

const DashboardRoutes = () => {
  const { routes } = useRoutes();

  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<HomePage />} />

        <Route element={<OrganizationLayout />}>
          <Route
            path={routes.ORGANIZATION.path}
            element={<OrganizationPage />}
          />

          <Route
            path={routes.LIST_DEVICES.path}
            element={<ListDevicesPage />}
          />
          <Route
            path={routes.CREATE_DEVICE.path}
            element={<CreateDevicePage />}
          />
          <Route
            path={routes.DETAIL_DEVICE.path}
            element={<DetailDevicePage />}
          />
          <Route
            path={routes.UPDATE_DEVICE.path}
            element={<UpdateDevicePage />}
          />

          <Route path={routes.LIST_ROOMS.path} element={<ListRoomsPage />} />
          <Route path={routes.CREATE_ROOM.path} element={<CreateRoomPage />} />
          <Route path={routes.DETAIL_ROOM.path} element={<DetailRoomPage />} />
          <Route path={routes.UPDATE_ROOM.path} element={<UpdateRoomPage />} />

          <Route path={routes.LIST_FLOORS.path} element={<ListFloorsPage />} />
          <Route
            path={routes.CREATE_FLOOR.path}
            element={<CreateFloorPage />}
          />
          <Route
            path={routes.DETAIL_FLOOR.path}
            element={<DetailFloorPage />}
          />
          <Route
            path={routes.UPDATE_FLOOR.path}
            element={<UpdateFloorPage />}
          />

          <Route
            path={routes.LIST_SECTIONS.path}
            element={<ListSectionsPage />}
          />
          <Route
            path={routes.CREATE_SECTION.path}
            element={<CreateSectionPage />}
          />
          <Route
            path={routes.DETAIL_SECTION.path}
            element={<DetailSectionPage />}
          />
          <Route
            path={routes.UPDATE_SECTION.path}
            element={<UpdateSectionPage />}
          />

          <Route
            path={routes.LIST_CAMPUSES.path}
            element={<ListCampusesPage />}
          />
          <Route
            path={routes.CREATE_CAMPUS.path}
            element={<CreateCampusPage />}
          />
          <Route
            path={routes.DETAIL_CAMPUS.path}
            element={<DetailCampusPage />}
          />
          <Route
            path={routes.UPDATE_CAMPUS.path}
            element={<UpdateCampusPage />}
          />
        </Route>
      </Route>

      <Route path="/auth/*" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default DashboardRoutes;
