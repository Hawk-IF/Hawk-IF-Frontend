import { type ILogoutRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";

class LogoutRepository extends BaseRepository implements ILogoutRepository {
  logout(): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.post("/token/logout");
    });
  }
}

export default LogoutRepository;
