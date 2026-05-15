import { personagem } from "./personagem.ts";

export class Superhero extends personagem {
  constructor(nome: string, forca: number, vida: number) {
    super(
      nome,
      forca,
      vida,
      90,
      50,
      "https://www.pngarts.com/files/11/Marvel-Doctor-Strange-Free-PNG-Image.png",
    );
  }

  public atacar(persona: personagem): void {
    console.log(`${this.nome} ata com magia o: ${persona.nome}`);
    persona.sofrerAtaque(this.força);
  }
}
