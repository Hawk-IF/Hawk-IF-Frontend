// Repositories - Access
import UserRepository from "@/src/infrastructure/adapters/output/api/repositories/access/UserRepository";

// Repositories - Auth
import RegisterRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/RegisterRepository";
import LoginWithDevelopmentRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/LoginWithDevelopmentRepository";
import LoginWithSuapRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/LoginWithSuapRepository";
import LoginWithSystemRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/LoginWithSystemRepository";
import LogoutRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/LogoutRepository";
import RefreshTokenRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/RefreshTokenRepository";
import VerifyTokenRepository from "@/src/infrastructure/adapters/output/api/repositories/auth/VerifyTokenRepository";

// Repositories - Locations
import CampusRepository from "@/src/infrastructure/adapters/output/api/repositories/locations/CampusRepository";
import FloorRepository from "@/src/infrastructure/adapters/output/api/repositories/locations/FloorRepository";
import InstitutionRepository from "@/src/infrastructure/adapters/output/api/repositories/locations/InstitutionRepository";
import RoomRepository from "@/src/infrastructure/adapters/output/api/repositories/locations/RoomRepository";
import SseRoomRepository from "@/src/infrastructure/adapters/output/api/repositories/locations/SseRoomRepository";
import SectionRepository from "@/src/infrastructure/adapters/output/api/repositories/locations/SectionRepository";

// Repositories - Devices
import DeviceRepository from "@/src/infrastructure/adapters/output/api/repositories/devices/DeviceRepository";

// Output Adapter
import { mainApi } from "@/src/infrastructure/adapters/output/api/clients/mainApi";
import { sseApi } from "@/src/infrastructure/adapters/output/api/clients/sseApi";
import { exceptionMapperFactory } from "./AdapterOutputApiDependencies";

const sseApiClient = new sseApi();

const repositoryDependencies = {
  // Access
  user: new UserRepository(mainApi, exceptionMapperFactory),

  // Auth
  register: new RegisterRepository(mainApi, exceptionMapperFactory),
  loginWithDevelopment: new LoginWithDevelopmentRepository(
    mainApi,
    exceptionMapperFactory,
  ),
  loginWithSuap: new LoginWithSuapRepository(),
  loginWithSystem: new LoginWithSystemRepository(
    mainApi,
    exceptionMapperFactory,
  ),
  logout: new LogoutRepository(mainApi, exceptionMapperFactory),
  refreshToken: new RefreshTokenRepository(mainApi, exceptionMapperFactory),
  verifyToken: new VerifyTokenRepository(mainApi, exceptionMapperFactory),

  // Devices
  device: new DeviceRepository(mainApi, exceptionMapperFactory),

  // Locations
  campus: new CampusRepository(mainApi, exceptionMapperFactory),
  floor: new FloorRepository(mainApi, exceptionMapperFactory),
  institution: new InstitutionRepository(mainApi, exceptionMapperFactory),
  room: new RoomRepository(mainApi, exceptionMapperFactory),
  sseRoom: new SseRoomRepository(sseApiClient, exceptionMapperFactory),
  section: new SectionRepository(mainApi, exceptionMapperFactory),
};

export default repositoryDependencies;
