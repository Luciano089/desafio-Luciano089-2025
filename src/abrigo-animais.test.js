import { AbrigoAnimais } from "./abrigo-animais";

describe("Abrigo de Animais", () => {
  test("Deve rejeitar animal inválido", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "CAIXA,RATO",
      "RATO,BOLA",
      "Lulu"
    );
    expect(resultado.erro).toBe("Animal inválido");
    expect(resultado.lista).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,NOVELO",
      "Rex,Fofo"
    );
    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Rex - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal intercalando brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,LASER",
      "BOLA,NOVELO,RATO,LASER",
      "Mimi,Fofo,Rex,Bola"
    );

    expect(resultado.lista[0]).toBe("Bola - abrigo");
    expect(resultado.lista[1]).toBe("Fofo - pessoa 2");
    expect(resultado.lista[2]).toBe("Mimi - abrigo");
    expect(resultado.lista[3]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test("Não deve permitir mais de 3 adoções por pessoa", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,CAIXA,NOVELO,LASER,SKATE",
      "NOVELO",
      "Rex,Bola,Bebe,Mimi,Fofo,Zero"
    );
    expect(resultado.lista.filter((l) => l.includes("pessoa 1")).length).toBe(
      3
    );
    expect(
      resultado.lista.filter((l) => l.includes("abrigo")).length
    ).toBeGreaterThan(0);
  });

  test("Deve rejeitar brinquedo inválido", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,ESPADA",
      "RATO,BOLA",
      "Rex"
    );

    expect(resultado.erro).toBe("Brinquedo inválido");
    expect(resultado.lista).toBeFalsy();
  });

  test("Deve adotar Loco apenas se houver outro animal antes", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,CAIXA,NOVELO",
      "RATO,NOVELO",
      "Rex,Loco"
    );
    expect(resultado.lista).toContain("Loco - pessoa 1");
  });
});
