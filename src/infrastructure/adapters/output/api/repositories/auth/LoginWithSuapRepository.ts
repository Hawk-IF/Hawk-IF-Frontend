import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { Settings } from "@infra/config/Settings";

class LoginWithSuapRepository implements ILoginWithSuapRepository {
  async login(): Promise<void> {
    window.location.href = `${Settings.API_URL}/account/suap/login`;
  }
}

export default LoginWithSuapRepository;
