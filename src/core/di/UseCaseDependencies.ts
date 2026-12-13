// DI
import repositoryDependencies from "./RepositoryDependencies";

// UseCases - Access
import GetAuthenticatedUserUseCase from "@/src/application/usecases/access/GetAuthenticatedUserUseCase";
import GetGroupsOfAuthenticatedUserUseCase from "@/src/application/usecases/access/GetGroupsOfAuthenticatedUserUseCase";

// UseCases - Auth
import RegisterUseCase from "@application/usecases/auth/RegisterUseCase";
import LoginWithDevelopmentUseCase from "@application/usecases/auth/LoginWithDevelopmentUseCase";
import LoginWithSuapUseCase from "@application/usecases/auth/LoginWithSuapUseCase";
import LoginWithSystemUseCase from "@application/usecases/auth/LoginWithSystemUseCase";
import LogoutUseCase from "@application/usecases/auth/LogoutUseCase";
import RefreshTokenUseCase from "@application/usecases/auth/RefreshTokenUseCase";
import VerifyTokenUseCase from "@application/usecases/auth/VerifyTokenUseCase";

// UseCases - Locations
import GetAllCampusesUseCase from "@application/usecases/locations/GetAllCampusesUseCase";
import GetAllInstitutionsUseCase from "@application/usecases/locations/GetAllInstitutionsUseCase";
import { MonitorRoomQuantityStatusUseCase } from "@/src/application/usecases/locations/MonitorRoomQuantityStatusUseCase";

const useCaseDependencies = {
  // Access
  getAuthenticatedUser: new GetAuthenticatedUserUseCase(
    repositoryDependencies.user,
  ),
  getGroupsOfAuthenticatedUser: new GetGroupsOfAuthenticatedUserUseCase(
    repositoryDependencies.user,
  ),

  // Auth
  register: new RegisterUseCase(repositoryDependencies.register),
  loginWithDevelopment: new LoginWithDevelopmentUseCase(
    repositoryDependencies.loginWithDevelopment,
  ),
  loginWithSuap: new LoginWithSuapUseCase(repositoryDependencies.loginWithSuap),
  loginWithSystem: new LoginWithSystemUseCase(
    repositoryDependencies.loginWithSystem,
  ),
  logout: new LogoutUseCase(repositoryDependencies.logout),
  refreshToken: new RefreshTokenUseCase(repositoryDependencies.refreshToken),
  verifyToken: new VerifyTokenUseCase(repositoryDependencies.verifyToken),

  // Locations
  getAllCampuses: new GetAllCampusesUseCase(repositoryDependencies.campus),
  getAllInstitutions: new GetAllInstitutionsUseCase(
    repositoryDependencies.institution,
  ),
  monitorRoomQuantityStatus: new MonitorRoomQuantityStatusUseCase(
    repositoryDependencies.sseRoom,
  ),
};

export default useCaseDependencies;
