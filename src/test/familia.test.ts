import { describe, expect, it } from "vitest";
import { familia, fotoUrl } from "@/data/familia";

describe("Correspondência dos arquivos das fotos", () => {
  const people = familia.flatMap((group) => group.pessoas);
  it.each([
    ["Ana Paula", "ana-paula.jpg"],
    ["Lucas Márcio", "lucas-marcio.jpg"],
    ["Millany", "millany.jpg"],
    ["Andreia", "andreia.jpg"],
  ])("associa %s a %s", (name, filename) => {
    expect(people.find((person) => person.nome === name)?.foto).toBe(filename);
  });
  it("carrega fotos a partir da base do site", () => {
    expect(fotoUrl("ana-paula.jpg")).toBe(`${import.meta.env.BASE_URL}fotos/ana-paula.jpg`);
  });
});