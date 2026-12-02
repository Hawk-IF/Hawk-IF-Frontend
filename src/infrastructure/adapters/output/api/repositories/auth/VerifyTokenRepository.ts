import { type IVerifyTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";

class VerifyTokenRepository
  extends BaseRepository
  implements IVerifyTokenRepository
{
  verify(): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.post("/token/verify");
    });
  }
}

export default VerifyTokenRepository;
