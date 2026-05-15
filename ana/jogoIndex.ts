import { Superhero } from "./superhero.ts";
import { Magico } from "./magico.ts";
import { Jogo } from "./Jogo.ts";
let superhero: Superhero = new Superhero("superhero", 100, 100);
let magico: Magico = new Magico("Magico", 100, 100);

let jogo: Jogo = new Jogo();
jogo.batalhar(superhero, magico);
