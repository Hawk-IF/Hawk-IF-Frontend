import { ZxcvbnFactory } from "@zxcvbn-ts/core";
import * as zxcvbnCommonPackage from "@zxcvbn-ts/language-common";

export class PasswordStrongerValidator {
  private static readonly zxcvbn = new ZxcvbnFactory({
    dictionary: {
      ...zxcvbnCommonPackage.dictionary,
    },
    graphs: zxcvbnCommonPackage.adjacencyGraphs,
  });

  static validate(minScore: number) {
    return (password: string): string => {
      const result = this.zxcvbn.check(password);

      if (result.score < minScore) {
        throw new Error(
          "A senha informada não oferece um nível adequado de segurança. Escolha uma combinação mais forte e menos previsível.",
        );
      }

      return password;
    };
  }
}
