import { personagem } from "./personagem.ts";

export class Magico extends personagem {
  constructor(nome: string, forca: number, vida: number) {
    super(
      nome,
      forca,
      vida,
      100,
      50,
      "https://tse1.mm.bing.net/th/id/OIP.Ud5DZ1b8ceEZgIH3eigI5gHaJ6?rs=1&pid=ImgDetMain&o=7&rm=3",
    );
  }

  public atacar(persona: personagem): void {
    console.log(`${this.nome} ata com magia o: ${persona.nome}`);
    persona.sofrerAtaque(this.força); 
  }
}
