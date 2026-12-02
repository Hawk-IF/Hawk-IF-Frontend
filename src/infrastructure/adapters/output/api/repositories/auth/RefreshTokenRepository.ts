import { type IRefreshTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";

class RefreshTokenRepository
  extends BaseRepository
  implements IRefreshTokenRepository
{
  refresh(): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.post("/token/refresh");
    });
  }
}

export default RefreshTokenRepository;
