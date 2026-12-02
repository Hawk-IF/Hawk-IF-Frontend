// DI
import repositoryDependencies from "./RepositoryDependencies";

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

const useCaseDependencies = {
  // Access
  register: new RegisterUseCase(repositoryDependencies.register),

  // Auth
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
};

export default useCaseDependencies;
