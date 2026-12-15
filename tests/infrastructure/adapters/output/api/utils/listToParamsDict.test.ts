import { describe, test, expect } from "vitest";

import listToParamsDict from "@api/utils/listToParamsDict";

describe("listToParamsDict", () => {
  test("deve converter uma lista em um dicionário de parâmetros", () => {
    const result = listToParamsDict(["FREE", "USED"], "status");

    expect(result).toEqual({
      status: ["FREE", "USED"],
    });
  });

  test("deve remover espaços em branco dos valores", () => {
    const result = listToParamsDict([" FREE ", " USED "], "status");

    expect(result).toEqual({
      status: ["FREE", "USED"],
    });
  });

  test("deve ignorar valores vazios", () => {
    const result = listToParamsDict(["", "  ", "FREE"], "status");

    expect(result).toEqual({
      status: ["FREE"],
    });
  });

  test("deve retornar objeto vazio quando não houver valores válidos", () => {
    const result = listToParamsDict(["", "  "], "status");

    expect(result).toEqual({});
  });

  test("deve retornar objeto vazio quando a lista estiver vazia", () => {
    expect(listToParamsDict([], "status")).toEqual({});
  });

  test("deve retornar objeto vazio quando a lista for undefined", () => {
    expect(listToParamsDict(undefined, "status")).toEqual({});
  });

  test("deve retornar objeto vazio quando o campo estiver vazio", () => {
    expect(listToParamsDict(["FREE"], "")).toEqual({});
  });

  test("deve retornar objeto vazio quando o campo contiver apenas espaços", () => {
    expect(listToParamsDict(["FREE"], "   ")).toEqual({});
  });

  test("deve remover espaços em branco do campo", () => {
    const result = listToParamsDict(["FREE"], " status ");

    expect(result).toEqual({
      status: ["FREE"],
    });
  });
});